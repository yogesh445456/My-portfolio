import { motion } from "framer-motion";

// Static circular profile picture with subtle glow and ring
export const ProfilePicture = ({ src }: { src?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto w-[360px] h-[360px] md:w-[480px] md:h-[480px]"
    >
      {/* Outer soft glow behind circle */}
      <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-primary/35 via-secondary/25 to-accent/25 blur-3xl z-0" />

      {/* Static gradient ring to mimic reference */}
      <div className="absolute -inset-[8px] rounded-full bg-gradient-to-tr from-primary via-secondary to-accent opacity-90 z-0" />

      {/* Slow rotating thin ring for life */}
      <motion.div
        className="absolute -inset-[2px] rounded-full border border-white/20 z-0"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      {/* Image */}
      <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-8 border-background shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
        {src ? (
          <img src={src} alt="Profile" className="w-full h-full object-cover object-center" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
            <span className="text-4xl font-bold text-white">Your Photo</span>
          </div>
        )}

        {/* Inner vignette for depth */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(transparent_62%,rgba(0,0,0,0.28))]" />
      </div>
    </motion.div>
  );
};

