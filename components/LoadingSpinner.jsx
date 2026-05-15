import React from "react";
import { motion } from "framer-motion";

export default function LoadingSpinner({ size = 40, message = "Processing..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-[rgba(0,212,255,0.2)]"
          style={{ borderTopColor: "#00d4ff" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner ring */}
        <motion.div
          className="absolute rounded-full border-2 border-[rgba(168,85,247,0.2)]"
          style={{
            inset: 6,
            borderBottomColor: "#a855f7",
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
        {/* Center dot */}
        <div
          className="absolute rounded-full bg-[#00d4ff]"
          style={{ inset: size / 2 - 3, width: 6, height: 6 }}
        />
      </div>
      {message && (
        <p className="text-slate-400 text-sm font-body animate-pulse">{message}</p>
      )}
    </div>
  );
}
