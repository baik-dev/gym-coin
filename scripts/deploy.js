const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🏋️  Deploying Gym Credit Token System...\n");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  const deployerBalance = await ethers.provider.getBalance(deployer.address);

  console.log("📋 Deployer address:", deployer.address);
  console.log("💰 Deployer balance:", ethers.formatEther(deployerBalance), "ETH\n");

  // ── Deploy UserProfile ──────────────────────────────────────────────────────
  console.log("1️⃣  Deploying UserProfile contract...");
  const UserProfile = await ethers.getContractFactory("UserProfile");
  const userProfile = await UserProfile.deploy();
  await userProfile.waitForDeployment();
  const userProfileAddress = await userProfile.getAddress();
  console.log("✅ UserProfile deployed to:", userProfileAddress);

  // ── Deploy GymCoin ──────────────────────────────────────────────────────────
  console.log("\n2️⃣  Deploying GymCoin ERC-20 contract...");

  const INITIAL_SUPPLY = 1_000_000;          // 1 million GC tokens
  const SELL_RATE = ethers.parseEther("0.001"); // 0.001 ETH per GC (user buys at this price)
  const BUY_RATE  = ethers.parseEther("0.0008"); // 0.0008 ETH per GC (owner buys back at this price)

  const GymCoin = await ethers.getContractFactory("GymCoin");
  const gymCoin = await GymCoin.deploy(INITIAL_SUPPLY, SELL_RATE, BUY_RATE);
  await gymCoin.waitForDeployment();
  const gymCoinAddress = await gymCoin.getAddress();
  console.log("✅ GymCoin deployed to:", gymCoinAddress);

  // ── Fund contract with ETH for buy-backs ───────────────────────────────────
  console.log("\n3️⃣  Funding GymCoin contract with ETH for buy-back reserves...");
  const fundTx = await deployer.sendTransaction({
    to: gymCoinAddress,
    value: ethers.parseEther("0.1"), // 0.1 ETH seed funding
  });
  await fundTx.wait();
  console.log("✅ Funded with 0.1 ETH");

  // ── Summary ─────────────────────────────────────────────────────────────────
  console.log("\n" + "=".repeat(60));
  console.log("🎉 DEPLOYMENT COMPLETE!");
  console.log("=".repeat(60));
  console.log("UserProfile Contract:", userProfileAddress);
  console.log("GymCoin Contract:    ", gymCoinAddress);
  console.log("Initial Supply:       1,000,000 GC");
  console.log("Sell Rate:            0.001 ETH per GC");
  console.log("Buy Rate:             0.0008 ETH per GC");
  console.log("=".repeat(60));

  // ── Write addresses to frontend ─────────────────────────────────────────────
  const addresses = {
    userProfile: userProfileAddress,
    gymCoin: gymCoinAddress,
    network: (await ethers.provider.getNetwork()).name,
    chainId: (await ethers.provider.getNetwork()).chainId.toString(),
    deployedAt: new Date().toISOString(),
  };

  // Save to contracts addresses file
  const addressesPath = path.join(__dirname, "../frontend/src/contracts/addresses.json");
  fs.mkdirSync(path.dirname(addressesPath), { recursive: true });
  fs.writeFileSync(addressesPath, JSON.stringify(addresses, null, 2));
  console.log("\n📁 Contract addresses saved to frontend/src/contracts/addresses.json");

  // Also copy ABIs
  const artifactsDir = path.join(__dirname, "../artifacts/contracts");
  const contractsDir = path.join(__dirname, "../frontend/src/contracts");

  if (fs.existsSync(artifactsDir)) {
    const gymCoinABI = JSON.parse(
      fs.readFileSync(path.join(artifactsDir, "GymCoin.sol/GymCoin.json"))
    ).abi;
    const userProfileABI = JSON.parse(
      fs.readFileSync(path.join(artifactsDir, "UserProfile.sol/UserProfile.json"))
    ).abi;

    fs.writeFileSync(
      path.join(contractsDir, "GymCoinABI.json"),
      JSON.stringify(gymCoinABI, null, 2)
    );
    fs.writeFileSync(
      path.join(contractsDir, "UserProfileABI.json"),
      JSON.stringify(userProfileABI, null, 2)
    );
    console.log("📁 ABIs copied to frontend/src/contracts/");
  }

  console.log("\n✨ Ready! Update your frontend .env with contract addresses.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
