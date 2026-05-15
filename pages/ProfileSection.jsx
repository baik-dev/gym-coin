import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Wallet, Calendar, CheckCircle } from "lucide-react";
import { formatAddress } from "../services/web3";

export default function ProfileSection({ profile, account, gcBalance, ethBalance }) {
  const registeredDate = profile?.registeredAt
    ? new Date(profile.registeredAt * 1000).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric",
      })
    : "—";

  const fields = [
    { icon: User,     label: "Username",       value: profile?.username || "—",          color: "blue"   },
    { icon: Mail,     label: "Email",           value: profile?.email || "—",             color: "purple" },
    { icon: Wallet,   label: "Wallet Address",  value: formatAddress(account),            color: "green"  },
    { icon: Calendar, label: "Member Since",    value: registeredDate,                    color: "pink"   },
  ];

  const colorMap = {
    blue:   { icon: "text-[#00d4ff]",  bg: "bg-[rgba(0,212,255,0.08)]",   border: "border-[rgba(0,212,255,0.15)]"   },
    purple: { icon: "text-[#a855f7]",  bg: "bg-[rgba(168,85,247,0.08)]",  border: "border-[rgba(168,85,247,0.15)]"  },
    green:  { icon: "text-[#00ff88]",  bg: "bg-[rgba(0,255,136,0.08)]",   border: "border-[rgba(0,255,136,0.15)]"   },
    pink:   { icon: "text-[#ff0080]",  bg: "bg-[rgba(255,0,128,0.08)]",   border: "border-[rgba(255,0,128,0.15)]"   },
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <motion.div
        className="glass-card p-6 flex items-center gap-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.3)]">
            <span className="font-display text-2xl font-bold text-black">
              {profile?.username?.[0]?.toUpperCase() || "?"}
            </span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#00ff88] flex items-center justify-center">
            <CheckCircle size={14} className="text-black" />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h2 className="font-display text-xl font-bold text-white mb-1">
            {profile?.username || "Unknown"}
          </h2>
          <p className="text-slate-400 text-sm font-body mb-3">{profile?.email || ""}</p>
          <div className="flex gap-4">
            <div>
              <p className="text-xs text-slate-500 font-mono-custom">GC Balance</p>
              <p className="text-[#00ff88] font-display font-bold">{gcBalance} <span className="text-slate-400 text-xs">GC</span></p>
            </div>
            <div className="w-px bg-[rgba(0,212,255,0.15)]" />
            <div>
              <p className="text-xs text-slate-500 font-mono-custom">ETH Balance</p>
              <p className="text-[#00d4ff] font-display font-bold">{ethBalance} <span className="text-slate-400 text-xs">ETH</span></p>
            </div>
          </div>
        </div>

        {/* Verified badge */}
        <div className="hidden sm:flex flex-col items-center gap-1">
          <div className="glass-card px-3 py-2 border border-[rgba(0,255,136,0.3)] text-center">
            <p className="text-[#00ff88] text-xs font-mono-custom">VERIFIED</p>
            <p className="text-[#00ff88] text-xs font-mono-custom">MEMBER</p>
          </div>
        </div>
      </motion.div>

      {/* Profile fields */}
      <div className="grid sm:grid-cols-2 gap-4">
        {fields.map((field, i) => {
          const c = colorMap[field.color];
          return (
            <motion.div
              key={field.label}
              className={`glass-card p-5 border ${c.border}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-8 h-8 rounded-lg ${c.bg} flex items-center justify-center`}>
                  <field.icon size={15} className={c.icon} />
                </div>
                <span className="text-slate-500 text-xs font-mono-custom uppercase tracking-widest">
                  {field.label}
                </span>
              </div>
              <p className="text-white font-body text-base pl-11">{field.value}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Full wallet address */}
      <motion.div
        className="glass-card p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-xs text-slate-500 font-mono-custom uppercase tracking-widest mb-2">Full Wallet Address</p>
        <p className="font-mono-custom text-[#00d4ff] text-sm break-all">{account}</p>
      </motion.div>
    </div>
  );
}
