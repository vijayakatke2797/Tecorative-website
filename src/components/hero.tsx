import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useTheme } from "@/lib/theme";

const PRINTER_IMG = "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=900&q=85&auto=format&fit=crop";

const WORDS = ["Precision.", "Creativity.", "Innovation."];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [wordIndex, setWordIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const isDark = theme === "dark";

  return (
    <div
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden flex items-center"
      style={{
        background: isDark
          ? "#0d0d0d"
          : "#f5f5f5",
      }}
    >
      {/* ── Subtle dot texture ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)"
            : "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Subtle left edge glow ── */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[40vw] z-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at left center, rgba(0,229,255,0.05) 0%, transparent 70%)"
            : "radial-gradient(ellipse at left center, rgba(0,140,163,0.06) 0%, transparent 70%)",
        }}
      />

      {/* ══════════════════════════════════
           SPLIT LAYOUT
      ══════════════════════════════════ */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-0 h-full pt-20">

        {/* ── LEFT: Text ── */}
        <motion.div
          style={{ y: contentY, opacity }}
          className="flex-1 flex flex-col justify-center lg:pr-16 text-left"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mb-7 inline-flex items-center gap-2 border border-primary/30 bg-primary/10 px-4 py-1.5 w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              India's Premium Maker Studio
            </span>
          </motion.div>

          {/* Title */}
          <div className="overflow-hidden mb-5">
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-display font-black leading-[0.9] tracking-tighter flex flex-wrap">
              {["TECH", "ORATIVE"].map((chunk, ci) => (
                chunk.split("").map((letter, li) => {
                  const i = ci === 0 ? li : 4 + li;
                  return (
                    <motion.span
                      key={`${ci}-${li}`}
                      initial={{ y: 100, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.3 + i * 0.045,
                        ease: [0.2, 0.65, 0.3, 0.9],
                      }}
                      className={`inline-block ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {letter}
                    </motion.span>
                  );
                })
              ))}
            </h1>
          </div>

          {/* Rotating tagline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex items-center gap-2 mb-3 flex-wrap"
          >
            <span
              className="text-lg md:text-xl font-light"
              style={{ color: isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" }}
            >
              3D Printing & Laser Cutting for
            </span>
            <span className="relative h-7 overflow-hidden inline-block min-w-[140px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -28, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 flex items-center text-lg md:text-xl font-semibold text-primary"
                >
                  {WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="text-sm md:text-base leading-relaxed max-w-md mb-9"
            style={{ color: isDark ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.45)" }}
          >
            From rapid prototypes to finished products — we bring your ideas to life with
            industrial-grade precision and fast turnaround times.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-3 mb-12"
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/85 font-bold px-8 h-12 text-sm rounded-none"
              asChild
            >
              <a href="#gallery" className="flex items-center gap-2">
                View Our Work <ArrowRight size={16} />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold px-8 h-12 text-sm rounded-none"
              style={{
                borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.18)",
                color: isDark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.75)",
              }}
              asChild
            >
              <a href="/quote">Get a Quote</a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="flex items-center gap-8 flex-wrap"
          >
            {[
              { value: "500+", label: "Projects Done" },
              { value: "48hr", label: "Turnaround" },
              { value: "15+", label: "Materials" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-3">
                {i > 0 && (
                  <div
                    className="w-px h-8"
                    style={{ background: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)" }}
                  />
                )}
                <div>
                  <div className="text-xl font-display font-black text-primary leading-none">{stat.value}</div>
                  <div
                    className="text-[11px] uppercase tracking-wider mt-0.5"
                    style={{ color: isDark ? "rgba(255,255,255,0.38)" : "rgba(0,0,0,0.4)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: 3D Printer Image ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hidden lg:flex flex-1 items-center justify-center h-full py-24"
        >
          <div className="relative w-full max-w-lg h-full max-h-[620px]">
            {/* Frame border accent */}
            <div
              className="absolute -inset-[1px] z-0"
              style={{
                background: isDark
                  ? "linear-gradient(135deg, rgba(0,229,255,0.3) 0%, transparent 50%, rgba(255,179,0,0.2) 100%)"
                  : "linear-gradient(135deg, rgba(0,140,163,0.3) 0%, transparent 50%, rgba(200,130,0,0.2) 100%)",
              }}
            />
            {/* Inner image container */}
            <div
              className="relative z-10 w-full h-full overflow-hidden"
              style={{
                background: isDark ? "#111" : "#e8e8e8",
              }}
            >
              <img
                src={PRINTER_IMG}
                alt="3D printer in action"
                className="w-full h-full object-cover object-center"
                style={{
                  filter: isDark
                    ? "brightness(0.85) saturate(0.9)"
                    : "brightness(1.05) saturate(0.95)",
                }}
              />
              {/* Bottom caption strip */}
              <div
                className="absolute bottom-0 left-0 right-0 px-5 py-4"
                style={{
                  background: isDark
                    ? "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)"
                    : "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)",
                }}
              >
                <p className="text-white text-xs font-semibold uppercase tracking-widest">
                  FDM 3D Printing in Progress
                </p>
                <p className="text-white/50 text-[11px] mt-0.5">Layer-by-layer fabrication</p>
              </div>
            </div>

            {/* Floating tag on image */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute -top-4 -right-4 z-20 bg-primary text-primary-foreground px-3 py-2 text-xs font-bold uppercase tracking-wider"
            >
              Live Production
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown
            size={20}
            style={{ color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
