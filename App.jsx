import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWallet } from "./hooks/useWallet";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import LoadingSpinner from "./components/LoadingSpinner";

export default function App() {
  const {
    account,
    profile,
    gcBalance,
    ethBalance,
    rates,
    isConnected,
    isLoading,
    isRegistered,
    connect,
    disconnect,
    refreshBalances,
    loadAccountData,
  } = useWallet();

  // After registration, reload profile
  const handleRegistered = () => {
    if (account) loadAccountData(account);
  };

  // Determine which view to render
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner size={48} message="Connecting to blockchain..." />
        </div>
      );
    }

    if (!isConnected) {
      return <LandingPage onConnect={connect} isLoading={isLoading} />;
    }

    if (!isRegistered) {
      return (
        <RegisterPage
          account={account}
          onRegistered={handleRegistered}
        />
      );
    }

    return (
      <Dashboard
        account={account}
        profile={profile}
        gcBalance={gcBalance}
        ethBalance={ethBalance}
        rates={rates}
        onSuccess={refreshBalances}
        onRefresh={refreshBalances}
      />
    );
  };

  return (
    <div className="scanline">
      <Navbar
        account={account}
        ethBalance={ethBalance}
        gcBalance={gcBalance}
        onConnect={connect}
        onDisconnect={disconnect}
        isLoading={isLoading}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={isConnected ? (isRegistered ? "dashboard" : "register") : "landing"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
