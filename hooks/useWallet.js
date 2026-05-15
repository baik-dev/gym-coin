import { useState, useEffect, useCallback } from "react";
import { toast } from "react-hot-toast";
import {
  connectWallet,
  getCurrentAccount,
  getETHBalance,
  getGCBalance,
  getUserProfile,
  getExchangeRates,
  switchToSepolia,
  parseError,
} from "../services/web3";

/**
 * useWallet — central hook for all wallet & blockchain state
 *
 * Exposes:
 *   account, profile, gcBalance, ethBalance, rates
 *   isConnected, isLoading, isRegistered
 *   connect(), disconnect(), refreshBalances()
 */
export function useWallet() {
  const [account, setAccount] = useState(null);
  const [profile, setProfile] = useState(null);
  const [gcBalance, setGcBalance] = useState("0");
  const [ethBalance, setEthBalance] = useState("0");
  const [rates, setRates] = useState({ sellRate: "0.001", buyRate: "0.0008" });
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  // ── Load on-chain data for a given address ──────────────────────────────────
  const loadAccountData = useCallback(async (address) => {
    if (!address) return;
    try {
      const [eth, gc, userProfile, exchangeRates] = await Promise.all([
        getETHBalance(address),
        getGCBalance(address).catch(() => "0"),
        getUserProfile(address).catch(() => null),
        getExchangeRates().catch(() => ({ sellRate: "0.001", buyRate: "0.0008" })),
      ]);

      setEthBalance(parseFloat(eth).toFixed(4));
      setGcBalance(parseFloat(gc).toFixed(2));
      setProfile(userProfile);
      setIsRegistered(!!userProfile);
      setRates(exchangeRates);
    } catch (err) {
      console.error("Failed to load account data:", err);
    }
  }, []);

  // ── Refresh just balances ────────────────────────────────────────────────────
  const refreshBalances = useCallback(async () => {
    if (!account) return;
    await loadAccountData(account);
  }, [account, loadAccountData]);

  // ── Connect wallet ───────────────────────────────────────────────────────────
  const connect = useCallback(async () => {
    setIsLoading(true);
    try {
      // Attempt Sepolia switch first (graceful fail if already correct)
      await switchToSepolia().catch(() => {});

      const address = await connectWallet();
      setAccount(address);
      await loadAccountData(address);
      toast.success("Wallet connected!");
    } catch (err) {
      toast.error(parseError(err));
    } finally {
      setIsLoading(false);
    }
  }, [loadAccountData]);

  // ── Disconnect wallet ────────────────────────────────────────────────────────
  const disconnect = useCallback(() => {
    setAccount(null);
    setProfile(null);
    setGcBalance("0");
    setEthBalance("0");
    setIsRegistered(false);
    toast("Wallet disconnected", { icon: "👋" });
  }, []);

  // ── Auto-restore session on page load ────────────────────────────────────────
  useEffect(() => {
    const restore = async () => {
      const address = await getCurrentAccount();
      if (address) {
        setAccount(address);
        await loadAccountData(address);
      }
    };
    restore();
  }, [loadAccountData]);

  // ── MetaMask event listeners ─────────────────────────────────────────────────
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnect();
      } else if (accounts[0] !== account) {
        setAccount(accounts[0]);
        loadAccountData(accounts[0]);
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [account, disconnect, loadAccountData]);

  return {
    account,
    profile,
    gcBalance,
    ethBalance,
    rates,
    isConnected: !!account,
    isLoading,
    isRegistered,
    connect,
    disconnect,
    refreshBalances,
    loadAccountData,
  };
}
