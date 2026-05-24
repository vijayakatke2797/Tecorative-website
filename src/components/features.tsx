import { motion } from "framer-motion";
import { Zap, Crosshair, Settings, DollarSign, Headset, Layers } from "lucide-react";

const features = [
  { icon: Zap, title: "Fast Turnaround", desc: "Rapid prototyping and production to meet tight deadlines.", color: "text-primary" },
  { icon: Crosshair, title: "High Precision", desc: "Industrial-grade accuracy for complex geometries and fine details.", color: "text-secondary" },
  { icon: Settings, title: "Custom Everything", desc: "If you can imagine it, we can figure out how to fabricate it.", color: "text-primary" },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Competitive rates without compromising on material quality.", color: "text-secondary" },
  { icon: Headset, title: "Expert Support", desc: "Technical guidance on material selection and design optimization.", color: "text-primary" },
  { icon: Layers, title: "Wide Material Range", desc: "PLA, PETG, ABS, Resin, Wood, Acrylic, Leather, and more.", color: "text-secondary" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Features() {
  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs text-primary font-semibold tracking-widest uppercase mb-4 block"
        >
          Why Techorative
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-display font-bold"
        >
          Built for <span className="text-primary">Makers</span> and <span className="text-secondary">Creators</span>
        </motion.h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -4, borderColor: "rgba(0, 229, 255, 0.3)" }}
              className="glass-card p-6 border border-white/10 flex items-start gap-5 group transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 15, scale: 1.15 }}
                className={`w-12 h-12 shrink-0 bg-white/5 flex items-center justify-center ${feature.color}`}
              >
                <Icon className="w-6 h-6" />
              </motion.div>
              <div>
                <h4 className="text-lg font-display font-semibold mb-2 group-hover:text-white transition-colors">{feature.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
