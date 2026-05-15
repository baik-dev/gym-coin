import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Coins, CheckCircle, Loader, AlertCircle } from "lucide-react";
import { toast } from "react-hot-toast";
import { transferGC, parseError, formatAddress } from "../services/web3";
import { ethers } from "ethers";

export default function TransferSection({ gcBalance, account, onSuccess }) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // Validate Ethereum address format
  const isValidAddress = recipient && ethers.isAddress(recipient);
  const isOwnAddress = recipient.toLowerCase() === account?.toLowerCase();

  const handleTransfer = async (e) => {
    e.preventDefault();
    const gcAmount = parseInt(amount, 10);

    if (!isValidAddress) {
      toast.error("Please enter a valid Ethereum address.");
      return;
    }
    if (isOwnAddress) {
      toast.error("Cannot transfer to your own address.");
      return;
    }
    if (!gcAmount || gcAmount <= 0) {
      toast.error("Enter a valid GC amount.");
      return;
    }
    if (gcAmount > parseFloat(gcBalance)) {
      toast.error("Insufficient GC balance.");
      return;
    }

    setLoading(true);
    try {
      toast.loading(`Transferring ${gcAmount} GC to ${formatAddress(recipient)}...`, { id: "transfer" });
      await transferGC(recipient, gcAmount);
      toast.success(`Successfully sent ${gcAmount} GC!`, { id: "transfer" });
      setRecipient("");
      setAmount("");
      onSuccess();
    } catch (err) {
      toast.error(parseError(err), { id: "transfer" });
    } finally {
      setLoading(false);
    }
  };

  const addressStatus = () => {
    if (!recipient) return null;
    if (isOwnAddress) return { icon: AlertCircle, text: "This is your own address", color: "text-[#ff0080]" };
    if (isValidAddress) return { icon: CheckCircle, text: "Valid Ethereum address", color: "text-[#00ff88]" };
    return { icon: AlertCircle, text: "Invalid Ethereum address", color: "text-[#ff0080]" };
  };

  const status = addressStatus();

  return (
    <div className="space-y-6">
      {/* Info card */}
      <motion.div
        className="glass-card p-5 border border-[rgba(168,85,247,0.2)] bg-gradient-to-br from-[rgba(168,85,247,0.05)] to-transparent flex items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#00d4ff] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
          <Send size={20} className="text-black" />
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-white mb-1">Transfer GC Tokens</h3>
          <p className="text-slate-400 text-sm font-body">
            Send Gym Coin to any wallet address on the Sepolia network. Available:{" "}
            <span className="text-[#00ff88] font-mono-custom">{gcBalance} GC</span>
          </p>
        </div>
      </motion.div>

      {/* Transfer form */}
      <motion.div
        className="glass-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <form onSubmit={handleTransfer} className="space-y-5">
          {/* Recipient address */}
          <div>
            <label className="block text-sm text-slate-400 mb-2 font-body">
              Recipient Wallet Address
            </label>
            <div className="relative">
              <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="0x..."
                className="input-neon pl-9 font-mono-custom"
              />
            </div>
            {/* Address validation */}
            <AnimatePresence>
              {status && (
                <motion.div
                  className={`flex items-center gap-1.5 mt-2 ${status.color}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <status.icon size={13} />
                  <span className="text-xs font-mono-custom">{status.text}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Amount */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-400 font-body">
                Amount (whole GC tokens)
              </label>
              <button
                type="button"
                onClick={() => setAmount(String(Math.floor(parseFloat(gcBalance))))}
                className="text-xs text-[#00d4ff] hover:text-white transition-colors font-mono-custom"
              >
                MAX: {gcBalance} GC
              </button>
            </div>
            <div className="relative">
              <Coins size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 10"
                className="input-neon pl-9 text-lg"
                min="1"
                required
              />
            </div>
          </div>

          {/* Summary preview */}
          <AnimatePresence>
            {isValidAddress && !isOwnAddress && amount && parseFloat(amount) > 0 && (
              <motion.div
                className="glass-card p-4 border border-[rgba(168,85,247,0.2)] bg-[rgba(168,85,247,0.04)]"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <p className="text-xs text-slate-500 font-mono-custom uppercase tracking-widest mb-3">Transfer Summary</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-body">From</span>
                    <span className="font-mono-custom text-slate-300">{formatAddress(account)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-body">To</span>
                    <span className="font-mono-custom text-[#a855f7]">{formatAddress(recipient)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-body">Amount</span>
                    <span className="font-mono-custom text-white font-bold">{amount} GC</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[rgba(168,85,247,0.15)]">
                    <span className="text-slate-400 font-body">Remaining balance</span>
                    <span className="font-mono-custom text-[#00ff88]">
                      {(parseFloat(gcBalance) - parseFloat(amount)).toFixed(2)} GC
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={loading || !isValidAddress || isOwnAddress || !amount}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-display text-sm font-bold uppercase tracking-widest bg-gradient-to-r from-[#a855f7]/20 to-[#00d4ff]/20 border border-[rgba(168,85,247,0.4)] text-[#a855f7] hover:from-[#a855f7]/30 hover:to-[#00d4ff]/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <Loader size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
            {loading ? "Sending..." : `Send ${amount || "?"} GC Tokens`}
          </motion.button>
        </form>
      </motion.div>

      {/* Safety note */}
      <motion.div
        className="glass-card p-4 border border-[rgba(255,165,0,0.2)] bg-[rgba(255,165,0,0.03)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xs text-amber-500/70 font-body">
          ⚠️ <strong>Double-check the recipient address.</strong> Blockchain transactions are irreversible.
          Always verify the address before confirming in MetaMask.
        </p>
      </motion.div>
    </div>
  );
}
