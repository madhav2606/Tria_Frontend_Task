import { motion } from "framer-motion";

export function Loader() {
  return (
    <div className="grid grid-cols-1 gap-3">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="backdrop-blur-xl bg-white/30 border border-white/30 rounded-2xl p-4 h-20"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
