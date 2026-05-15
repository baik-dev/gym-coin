import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Calculator, Loader, ArrowRightLeft } from "lucide-react";
import { toast } from "react-hot-toast";
import { buyGC, sellGC, parseError } from "../services/web3";

export default function BuySellSection({ gcBalance, ethBalance, rates, onSuccess }) {
  const [tab, setTab] = useState("buy"); // "buy" | "sell"
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const isBuy = tab === "buy";
  const rate = isBuy ? parseFloat(rates.sellRate) : parseFloat(rates.buyRate);
  const ethCost = amount ? (parseFloat(amount) * rate).toFixed(6) : "0";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const gcAmount = parseInt(amount, 10);
    if (!gcAmount || gcAmount <= 0) {
      toast.error("Enter a valid amount greater than 0.");
      return;
    }

    setLoading(true);
    const action = isBuy ? "Buy" : "Sell";
    try {
      toast.loading(`${action}ing ${gcAmount} GC tokens...`, { id: "tx" });
      if (isBuy) {
        await buyGC(gcAmount);
      } else {
        await sellGC(gcAmount);
      }
      toast.success(`Successfully ${isBuy ? "bought" : "sold"} ${gcAmount} GC!`, { id: "tx" });
      setAmount("");
      onSuccess();
    } catch (err) {
      toast.error(parseError(err), { id: "tx" });
    } finally {
      setLoading(false);
    }
  };

  const maxAmount = isBuy
    ? Math.floor(parseFloat(ethBalance) / rate)
    : Math.floor(parseFloat(gcBalance));

  return (
    <div className="space-y-6">
      {/* Rate display cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        <motion.div
          className="glass-card p-5 border border-[rgba(0,212,255,0.2)] bg-gradient-to-br from-[rgba(0,212,255,0.05)] to-transparent"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown size={16} className="text-[#00d4ff]" />
            <span className="text-slate-400 text-xs font-mono-custom uppercase tracking-widest">Buy Rate</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display text-2xl font-bold text-[#00d4ff]">{rates.sellRate}</span>
            <span className="text-slate-400 text-sm mb-1">ETH per GC</span>
          </div>
          <p className="text-slate-600 text-xs mt-1 font-body">Price you pay to buy 1 GC</p>
        </motion.div>

        <motion.div
          className="glass-card p-5 border border-[rgba(0,255,136,0.2)] bg-gradient-to-br from-[rgba(0,255,136,0.05)] to-transparent"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-[#00ff88]" />
            <span className="text-slate-400 text-xs font-mono-custom uppercase tracking-widest">Sell Rate</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display text-2xl font-bold text-[#00ff88]">{rates.buyRate}</span>
            <span className="text-slate-400 text-sm mb-1">ETH per GC</span>
          </div>
          <p className="text-slate-600 text-xs mt-1 font-body">ETH you receive per GC sold</p>
        </motion.div>
      </div>

      {/* Buy/Sell form */}
      <motion.div
        className="glass-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Tab switcher */}
        <div className="flex mb-6 bg-[rgba(0,0,0,0.3)] rounded-xl p-1">
          {["buy", "sell"].map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setAmount(""); }}
              className={`flex-1 py-2.5 rounded-lg font-display text-sm font-bold uppercase tracking-widest transition-all ${
                tab === t
                  ? t === "buy"
                    ? "bg-gradient-to-r from-[#00d4ff]/20 to-[#a855f7]/20 text-[#00d4ff] border border-[rgba(0,212,255,0.3)]"
                    : "bg-gradient-to-r from-[#00ff88]/20 to-[#00d4ff]/20 text-[#00ff88] border border-[rgba(0,255,136,0.3)]"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {t === "buy" ? "Buy GC" : "Sell GC"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Amount input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-400 font-body">
                Amount (whole GC tokens)
              </label>
              <button
                type="button"
                onClick={() => setAmount(String(maxAmount))}
                className="text-xs text-[#00d4ff] hover:text-white transition-colors font-mono-custom"
              >
                MAX: {maxAmount} GC
              </button>
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter GC amount (e.g. 10)"
              className="input-neon text-lg"
              min="1"
              max={maxAmount}
              required
            />
          </div>

          {/* Cost preview */}
          <AnimatePresence>
            {amount && parseFloat(amount) > 0 && (
              <motion.div
                className="glass-card p-4 border border-[rgba(0,212,255,0.15)] bg-[rgba(0,212,255,0.03)]"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Calculator size={14} className="text-[#00d4ff]" />
                  <span className="text-xs text-slate-400 font-mono-custom uppercase">Transaction Preview</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 font-body">{isBuy ? "You pay" : "You receive"}</span>
                    <span className="font-mono-custom text-white">{ethCost} ETH</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 font-body">{isBuy ? "You receive" : "You pay"}</span>
                    <span className={`font-mono-custom ${isBuy ? "text-[#00d4ff]" : "text-[#ff0080]"}`}>
                      {amount} GC
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 font-body">Rate</span>
                    <span className="font-mono-custom text-slate-300">{rate} ETH / GC</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Balances */}
          <div className="flex justify-between text-xs text-slate-500 font-mono-custom">
            <span>ETH Balance: {ethBalance}</span>
            <span>GC Balance: {gcBalance}</span>
          </div>

          <motion.button
            type="submit"
            disabled={loading || !amount}
            className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-display text-sm font-bold uppercase tracking-widest transition-all ${
              isBuy
                ? "bg-gradient-to-r from-[#00d4ff]/20 to-[#a855f7]/20 border border-[rgba(0,212,255,0.4)] text-[#00d4ff] hover:from-[#00d4ff]/30 hover:to-[#a855f7]/30 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                : "bg-gradient-to-r from-[#00ff88]/20 to-[#00d4ff]/20 border border-[rgba(0,255,136,0.4)] text-[#00ff88] hover:from-[#00ff88]/30 hover:to-[#00d4ff]/30 hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]"
            } disabled:opacity-40 disabled:cursor-not-allowed`}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <Loader size={16} className="animate-spin" />
            ) : (
              <ArrowRightLeft size={16} />
            )}
            {loading
              ? "Processing Transaction..."
              : isBuy
              ? `Buy ${amount || "?"} GC for ${ethCost} ETH`
              : `Sell ${amount || "?"} GC for ${ethCost} ETH`
            }
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
