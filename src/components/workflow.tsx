import { motion } from "framer-motion";
import { UploadCloud, PenTool, CheckCircle, Package } from "lucide-react";

const steps = [
  { icon: UploadCloud, title: "1. Share Your Idea", desc: "Upload your STL/OBJ/SVG files or describe what you want." },
  { icon: PenTool, title: "2. We Review & Quote", desc: "We check feasibility, suggest materials, and provide a quote." },
  { icon: CheckCircle, title: "3. Production Begins", desc: "Our machines get to work with high-precision fabrication." },
  { icon: Package, title: "4. Delivery", desc: "Carefully packed and shipped directly to your door." },
];

export default function Workflow() {
  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="glass-card p-8 md:p-16 border-l-4 border-l-secondary relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-secondary/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-primary/8 blur-3xl rounded-full pointer-events-none" />

        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4">
            <motion.span
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs text-secondary font-semibold tracking-widest uppercase mb-4 block"
            >
              How it Works
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-4xl md:text-5xl font-display font-bold mb-6"
            >
              Custom Printing is our <span className="text-secondary">Specialty</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg mb-6"
            >
              No design? No problem. Our team can help design from scratch. Have a file? Upload it and we'll bring it to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/3 border border-white/8 p-4"
            >
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Accepted Formats</h4>
              <div className="flex flex-wrap gap-2">
                {["STL", "OBJ", "SVG", "DXF", "PDF", "PNG", "JPG"].map((fmt) => (
                  <span key={fmt} className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 text-muted-foreground">
                    {fmt}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Max file size: 25MB</p>
            </motion.div>
          </div>

          <div className="md:col-span-8">
            <div className="grid sm:grid-cols-2 gap-4 relative">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.12 }}
                    whileHover={{ borderColor: "rgba(0, 229, 255, 0.3)", y: -3 }}
                    className="bg-background/80 p-6 border border-white/8 relative z-10 transition-all duration-300 group"
                  >
                    <motion.div
                      className="w-14 h-14 bg-white/5 flex items-center justify-center text-secondary mb-4"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className="w-7 h-7" />
                    </motion.div>
                    <h4 className="text-lg font-display font-semibold mb-2 group-hover:text-white transition-colors">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
