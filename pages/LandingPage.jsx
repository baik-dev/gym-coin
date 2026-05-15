import React from "react";
import { motion } from "framer-motion";
import { Wallet, Shield, Zap, ArrowRight, Dumbbell, Coins, Users } from "lucide-react";

const features = [
  {
    icon: Coins,
    title: "Buy & Sell GC",
    desc: "Purchase Gym Coin with ETH at transparent rates. Sell back anytime.",
    color: "blue",
  },
  {
    icon: Users,
    title: "Transfer Credits",
    desc: "Send GC tokens to friends or family across any gym in the network.",
    color: "purple",
  },
  {
    icon: Shield,
    title: "Tamper-Proof",
    desc: "Smart contracts on Ethereum ensure nobody—not even gym owners—can cheat.",
    color: "green",
  },
  {
    icon: Zap,
    title: "Instant Access",
    desc: "Use your GC at any gym branch instantly with your MetaMask wallet.",
    color: "pink",
  },
];

const colorMap = {
  blue:   "from-[#00d4ff]/10 border-[#00d4ff]/20 text-[#00d4ff]",
  purple: "from-[#a855f7]/10 border-[#a855f7]/20 text-[#a855f7]",
  green:  "from-[#00ff88]/10 border-[#00ff88]/20 text-[#00ff88]",
  pink:   "from-[#ff0080]/10 border-[#ff0080]/20 text-[#ff0080]",
};

export default function LandingPage({ onConnect, isLoading }) {
  return (
    <div className="min-h-screen bg-grid relative overflow-hidden">

      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff] opacity-[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#a855f7] opacity-[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20">

        {/* Hero */}
        <div className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8 text-sm text-[#00d4ff] font-mono-custom"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="status-dot active" />
            Live on Sepolia Testnet
          </motion.div>

          <motion.h1
            className="font-display text-5xl sm:text-7xl font-black leading-none mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-white">GYM</span>
            <br />
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#a855f7] to-[#00d4ff] bg-clip-text text-transparent bg-[length:200%_auto] animate-[border-rotate_3s_linear_infinite]">
              COIN
            </span>
          </motion.h1>

          <motion.p
            className="text-slate-400 text-xl max-w-2xl mx-auto mb-4 font-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            A decentralized credit system for the modern gym network.
            Buy, sell, and transfer{" "}
            <span className="text-[#00d4ff]">Gym Coin (GC)</span> powered by
            Ethereum blockchain.
          </motion.p>

          <motion.p
            className="text-slate-500 text-base mb-10 font-mono-custom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            Token: GC &nbsp;|&nbsp; Network: Sepolia &nbsp;|&nbsp; Standard: ERC-20
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <motion.button
              onClick={onConnect}
              disabled={isLoading}
              className="btn-neon flex items-center gap-3 text-base px-8 py-4"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Wallet size={20} />
              {isLoading ? "Connecting..." : "Connect MetaMask"}
              <ArrowRight size={18} />
            </motion.button>

            <a
              href="https://sepoliafaucet.com"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 text-sm hover:text-[#00d4ff] transition-colors font-body flex items-center gap-1"
            >
              Need Sepolia ETH? →
            </a>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {features.map((f, i) => {
            const color = colorMap[f.color];
            return (
              <motion.div
                key={f.title}
                className={`glass-card bg-gradient-to-br ${color} to-transparent p-6 border`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <f.icon size={28} className={`mb-4 ${color.split(" ")[2]}`} />
                <h3 className="font-display text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm font-body leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* How it works */}
        <motion.div
          className="glass-card p-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Dumbbell size={24} className="text-[#00d4ff]" />
            <h2 className="font-display text-xl font-bold text-white">How It Works</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: "01", text: "Connect your MetaMask wallet & register your gym account" },
              { step: "02", text: "Buy GC tokens using Sepolia ETH at the current exchange rate" },
              { step: "03", text: "Use or transfer GC at any gym in the network" },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center gap-2">
                <span className="font-display text-3xl font-black text-[rgba(0,212,255,0.3)]">{item.step}</span>
                <p className="text-slate-300 text-sm font-body">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
