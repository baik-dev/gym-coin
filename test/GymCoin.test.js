const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Gym Credit Token System", function () {
  let userProfile, gymCoin;
  let owner, user1, user2;
  const INITIAL_SUPPLY = 1_000_000;
  const SELL_RATE = ethers.parseEther("0.001");
  const BUY_RATE = ethers.parseEther("0.0008");

  beforeEach(async () => {
    [owner, user1, user2] = await ethers.getSigners();

    const UserProfile = await ethers.getContractFactory("UserProfile");
    userProfile = await UserProfile.deploy();

    const GymCoin = await ethers.getContractFactory("GymCoin");
    gymCoin = await GymCoin.deploy(INITIAL_SUPPLY, SELL_RATE, BUY_RATE);

    // Fund contract for buy-backs
    await owner.sendTransaction({
      to: await gymCoin.getAddress(),
      value: ethers.parseEther("1"),
    });
  });

  // ── UserProfile Tests ────────────────────────────────────────────────────────

  describe("UserProfile", () => {
    it("registers a user successfully", async () => {
      await userProfile.connect(user1).registerUser("alice", "alice@gym.com");
      const [username, email, wallet] = await userProfile.getUser(user1.address);
      expect(username).to.equal("alice");
      expect(email).to.equal("alice@gym.com");
      expect(wallet).to.equal(user1.address);
    });

    it("prevents duplicate registration", async () => {
      await userProfile.connect(user1).registerUser("alice", "alice@gym.com");
      await expect(
        userProfile.connect(user1).registerUser("alice2", "a@b.com")
      ).to.be.revertedWith("User already registered");
    });

    it("prevents duplicate username", async () => {
      await userProfile.connect(user1).registerUser("alice", "alice@gym.com");
      await expect(
        userProfile.connect(user2).registerUser("alice", "b@gym.com")
      ).to.be.revertedWith("Username already taken");
    });

    it("rejects empty username", async () => {
      await expect(
        userProfile.connect(user1).registerUser("", "a@b.com")
      ).to.be.revertedWith("Username cannot be empty");
    });

    it("correctly reports registration status", async () => {
      expect(await userProfile.isUserRegistered(user1.address)).to.be.false;
      await userProfile.connect(user1).registerUser("alice", "a@gym.com");
      expect(await userProfile.isUserRegistered(user1.address)).to.be.true;
    });
  });

  // ── GymCoin Tests ────────────────────────────────────────────────────────────

  describe("GymCoin", () => {
    it("has correct name and symbol", async () => {
      expect(await gymCoin.name()).to.equal("Gym Coin");
      expect(await gymCoin.symbol()).to.equal("GC");
    });

    it("mints initial supply to owner", async () => {
      const ownerBalance = await gymCoin.balanceOf(owner.address);
      const expected = BigInt(INITIAL_SUPPLY) * BigInt(10 ** 18);
      expect(ownerBalance).to.equal(expected);
    });

    it("allows user to buy GC with correct ETH", async () => {
      const gcAmount = 10n;
      const ethNeeded = gcAmount * SELL_RATE;
      await gymCoin.connect(user1).buy(gcAmount, { value: ethNeeded });
      const balance = await gymCoin.balanceOf(user1.address);
      expect(balance).to.equal(gcAmount * BigInt(10 ** 18));
    });

    it("rejects buy with wrong ETH amount", async () => {
      await expect(
        gymCoin.connect(user1).buy(10n, { value: ethers.parseEther("0.005") })
      ).to.be.revertedWith("Incorrect ETH amount sent");
    });

    it("allows user to sell GC for ETH", async () => {
      const gcAmount = 10n;
      await gymCoin.connect(user1).buy(gcAmount, { value: gcAmount * SELL_RATE });

      const before = await ethers.provider.getBalance(user1.address);
      const tx = await gymCoin.connect(user1).sell(gcAmount);
      const receipt = await tx.wait();
      const gasUsed = receipt.gasUsed * receipt.gasPrice;
      const after = await ethers.provider.getBalance(user1.address);

      // Net gain should be ≈ gcAmount * buyRate minus gas
      const expected = gcAmount * BUY_RATE;
      expect(after - before + gasUsed).to.be.closeTo(expected, ethers.parseEther("0.0001"));
    });

    it("prevents selling more than balance", async () => {
      await expect(gymCoin.connect(user1).sell(10n)).to.be.revertedWith(
        "Insufficient GC balance"
      );
    });

    it("allows GC transfer between users", async () => {
      const gcAmount = 10n;
      await gymCoin.connect(user1).buy(gcAmount, { value: gcAmount * SELL_RATE });
      await gymCoin.connect(user1).transfer(user2.address, 5n);

      const u1Balance = await gymCoin.balanceOf(user1.address);
      const u2Balance = await gymCoin.balanceOf(user2.address);
      expect(u1Balance).to.equal(5n * BigInt(10 ** 18));
      expect(u2Balance).to.equal(5n * BigInt(10 ** 18));
    });

    it("only owner can update rates", async () => {
      await expect(
        gymCoin.connect(user1).setRates(SELL_RATE, BUY_RATE)
      ).to.be.reverted;

      await gymCoin.connect(owner).setRates(
        ethers.parseEther("0.002"),
        ethers.parseEther("0.001")
      );
      expect(await gymCoin.sellRate()).to.equal(ethers.parseEther("0.002"));
    });
  });
});
