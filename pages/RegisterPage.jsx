import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, ArrowRight, Loader } from "lucide-react";
import { toast } from "react-hot-toast";
import { registerUser, parseError } from "../services/web3";

export default function RegisterPage({ account, onRegistered }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (username.length > 32) {
      toast.error("Username must be 32 characters or less.");
      return;
    }

    setLoading(true);
    try {
      toast.loading("Submitting registration to blockchain...", { id: "register" });
      await registerUser(username.trim(), email.trim());
      toast.success("Account registered successfully!", { id: "register" });
      onRegistered();
    } catch (err) {
      toast.error(parseError(err), { id: "register" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-grid flex items-center justify-center p-6">
      {/* Background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#a855f7] opacity-[0.04] rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#a855f7] mb-5 shadow-[0_0_30px_rgba(0,212,255,0.4)]">
            <User size={28} className="text-black" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">
            CREATE ACCOUNT
          </h1>
          <p className="text-slate-400 font-body text-sm">
            Register your gym profile on-chain to access all features
          </p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          {/* Wallet display */}
          <div className="mb-6 p-3 rounded-lg bg-[rgba(0,212,255,0.05)] border border-[rgba(0,212,255,0.15)]">
            <p className="text-xs text-slate-500 mb-1 font-mono-custom uppercase tracking-widest">Wallet</p>
            <p className="font-mono-custom text-[#00d4ff] text-sm break-all">{account}</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-body">
                Username
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. gym_hero"
                  className="input-neon pl-9"
                  maxLength={32}
                  required
                />
              </div>
              <p className="text-xs text-slate-600 mt-1 font-mono-custom">{username.length}/32</p>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-body">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-neon pl-9"
                  required
                />
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className="btn-neon w-full flex items-center justify-center gap-2 py-4 mt-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <Loader size={16} className="animate-spin" />
              ) : (
                <>
                  Register Account
                  <ArrowRight size={16} />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-slate-600 mt-5 font-body">
            Registration is stored permanently on the Ethereum blockchain
          </p>
        </div>
      </motion.div>
    </div>
  );
}
