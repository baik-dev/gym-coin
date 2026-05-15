import React from "react";
import { motion } from "framer-motion";

/**
 * Animated statistic card for the dashboard
 */
export default function StatCard({ icon: Icon, label, value, unit, color = "blue", delay = 0 }) {
  const colorMap = {
    blue:   { text: "text-[#00d4ff]",  border: "border-[rgba(0,212,255,0.2)]",   bg: "from-[rgba(0,212,255,0.08)]",  icon: "text-[#00d4ff]"  },
    purple: { text: "text-[#a855f7]",  border: "border-[rgba(168,85,247,0.2)]",  bg: "from-[rgba(168,85,247,0.08)]", icon: "text-[#a855f7]"  },
    green:  { text: "text-[#00ff88]",  border: "border-[rgba(0,255,136,0.2)]",   bg: "from-[rgba(0,255,136,0.08)]",  icon: "text-[#00ff88]"  },
    pink:   { text: "text-[#ff0080]",  border: "border-[rgba(255,0,128,0.2)]",   bg: "from-[rgba(255,0,128,0.08)]",  icon: "text-[#ff0080]"  },
  };
  const c = colorMap[color] || colorMap.blue;

  return (
    <motion.div
      className={`glass-card border ${c.border} p-5 bg-gradient-to-br ${c.bg} to-transparent relative overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      {/* Decorative corner */}
      <div className={`absolute top-0 right-0 w-16 h-16 ${c.bg} rounded-bl-full opacity-30`} />

      <div className="flex items-start justify-between mb-3">
        <span className="text-slate-400 text-sm font-body tracking-wide uppercase">{label}</span>
        <div className={`w-8 h-8 rounded-lg bg-[rgba(0,0,0,0.3)] flex items-center justify-center`}>
          <Icon size={16} className={c.icon} />
        </div>
      </div>

      <div className="flex items-end gap-2">
        <span className={`font-display text-2xl font-bold ${c.text}`}>{value}</span>
        {unit && <span className="text-slate-400 text-sm mb-1">{unit}</span>}
      </div>
    </motion.div>
  );
}
