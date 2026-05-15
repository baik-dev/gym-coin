import React from "react";
import { motion } from "framer-motion";
import { Wallet, LogOut, Zap, Activity } from "lucide-react";
import { formatAddress } from "../services/web3";

export default function Navbar({ account, ethBalance, gcBalance, onConnect, onDisconnect, isLoading }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(0,212,255,0.15)] bg-[rgba(2,4,10,0.9)] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center">
            <Zap size={18} className="text-black" />
          </div>
          <span className="font-display text-lg font-bold tracking-widest text-white hidden sm:block">
            GYM<span className="text-neon-blue">COIN</span>
          </span>
        </motion.div>

        {/* Right side */}
        <div className="flex items-center gap-3">

          {account ? (
            <>
              {/* Balances */}
              <motion.div
                className="hidden md:flex items-center gap-4 glass-card px-4 py-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-sm font-body">ETH</span>
                  <span className="text-neon-blue font-mono-custom text-sm">{ethBalance}</span>
                </div>
                <div className="w-px h-4 bg-[rgba(0,212,255,0.2)]" />
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-sm font-body">GC</span>
                  <span className="text-neon-green font-mono-custom text-sm">{gcBalance}</span>
                </div>
              </motion.div>

              {/* Address chip */}
              <motion.div
                className="glass-card px-3 py-2 flex items-center gap-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="status-dot active" />
                <span className="font-mono-custom text-sm text-slate-300">
                  {formatAddress(account)}
                </span>
              </motion.div>

              {/* Disconnect */}
              <motion.button
                onClick={onDisconnect}
                className="w-9 h-9 rounded-lg border border-[rgba(255,0,128,0.3)] bg-[rgba(255,0,128,0.1)] flex items-center justify-center hover:bg-[rgba(255,0,128,0.2)] transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Disconnect wallet"
              >
                <LogOut size={15} className="text-[#ff0080]" />
              </motion.button>
            </>
          ) : (
            <motion.button
              onClick={onConnect}
              disabled={isLoading}
              className="btn-neon flex items-center gap-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {isLoading ? (
                <Activity size={15} className="animate-spin" />
              ) : (
                <Wallet size={15} />
              )}
              {isLoading ? "Connecting..." : "Connect Wallet"}
            </motion.button>
          )}
        </div>
      </div>
    </nav>
  );
}
