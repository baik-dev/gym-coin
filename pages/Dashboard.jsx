import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, ArrowRightLeft, Send, Coins, Wallet, RefreshCw } from "lucide-react";
import StatCard from "../components/StatCard";
import ProfileSection from "./ProfileSection";
import BuySellSection from "./BuySellSection";
import TransferSection from "./TransferSection";

const tabs = [
  { id: "profile",  label: "Profile",   icon: User           },
  { id: "buysell",  label: "Buy / Sell", icon: ArrowRightLeft },
  { id: "transfer", label: "Transfer",   icon: Send           },
];

export default function Dashboard({
  account, profile, gcBalance, ethBalance, rates, onSuccess, onRefresh,
}) {
  const [activeTab, setActiveTab] = useState("profile");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <div className="min-h-screen bg-grid pt-20 pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Dashboard header */}
        <motion.div
          className="flex items-center justify-between mb-6 pt-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              DASHBOARD
            </h1>
            <p className="text-slate-500 text-sm font-mono-custom mt-1">
              Welcome back,{" "}
              <span className="text-[#00d4ff]">{profile?.username || "Gym Member"}</span>
            </p>
          </div>

          <motion.button
            onClick={handleRefresh}
            className="w-9 h-9 rounded-lg glass-card border border-[rgba(0,212,255,0.2)] flex items-center justify-center hover:border-[rgba(0,212,255,0.4)] transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Refresh balances"
          >
            <RefreshCw
              size={15}
              className={`text-[#00d4ff] ${refreshing ? "animate-spin" : ""}`}
            />
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <StatCard icon={Coins}  label="GC Balance" value={gcBalance}  unit="GC"  color="green"  delay={0}    />
          <StatCard icon={Wallet} label="ETH Balance" value={ethBalance} unit="ETH" color="blue"   delay={0.05} />
          <StatCard icon={ArrowRightLeft} label="Buy Rate"  value={rates.sellRate} unit="ETH" color="purple" delay={0.1} />
          <StatCard icon={ArrowRightLeft} label="Sell Rate" value={rates.buyRate}  unit="ETH" color="pink"   delay={0.15} />
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-[rgba(0,212,255,0.1)] mb-6 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-display uppercase tracking-widest transition-all relative ${
                activeTab === tab.id
                  ? "text-[#00d4ff]"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00d4ff] shadow-[0_0_8px_#00d4ff]"
                  layoutId="tab-indicator"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "profile" && (
              <ProfileSection
                profile={profile}
                account={account}
                gcBalance={gcBalance}
                ethBalance={ethBalance}
              />
            )}
            {activeTab === "buysell" && (
              <BuySellSection
                gcBalance={gcBalance}
                ethBalance={ethBalance}
                rates={rates}
                onSuccess={onSuccess}
              />
            )}
            {activeTab === "transfer" && (
              <TransferSection
                gcBalance={gcBalance}
                account={account}
                onSuccess={onSuccess}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
