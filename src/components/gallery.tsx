import { motion } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import imgF1 from "@/assets/images/p-f1-display.jpg";
import imgClock from "@/assets/images/p-clock-1.png";
import imgDragon from "@/assets/images/p-dragon-2.jpg";
import imgRecaro from "@/assets/images/p-recaro-ctrl-1.jpg";
import imgKeyholder from "@/assets/images/p-keyholder-1.jpg";
import imgNameplate from "@/assets/images/p-nameplate.jpg";

const images = [
  { src: imgF1,        alt: "F1 diecast car hexagonal display organizer",     span: "md:col-span-2 md:row-span-2" },
  { src: imgClock,     alt: "Decorative tree wall clock — laser cut",          span: "col-span-1 row-span-1" },
  { src: imgDragon,    alt: "Flexi articulated dragon figurine — 3D printed",  span: "col-span-1 row-span-1" },
  { src: imgRecaro,    alt: "RECARO racing seat controller stand",             span: "md:col-span-2 row-span-1" },
  { src: imgKeyholder, alt: "Wall-mounted key holder with coin dispenser",     span: "col-span-1 row-span-1" },
  { src: imgNameplate, alt: "Custom 3D printed name plate",                   span: "col-span-1 row-span-1" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.93 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs text-primary font-semibold tracking-widest uppercase mb-4 block"
        >
          Our Work
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-display font-bold mb-4"
        >
          Our <span className="text-secondary">Portfolio</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground text-lg max-w-2xl"
        >
          A selection of our finest 3D prints and laser-cut creations. Follow{" "}
          <a href="https://instagram.com/techorative" target="_blank" rel="noreferrer" className="text-primary hover:underline">
            @techorative
          </a>{" "}
          for more.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[240px]"
      >
        {images.map((img, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.02, zIndex: 10 }}
            onClick={() => setLightbox(i)}
            className={`relative group overflow-hidden bg-white/5 border border-white/10 cursor-pointer ${img.span}`}
          >
            <div className="absolute inset-0 bg-primary/15 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex flex-col items-end justify-start p-4">
              <div className="w-8 h-8 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white">
                <ZoomIn size={16} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-sm font-medium">{img.alt}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 250 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                className="w-full max-h-[80vh] object-contain"
              />
              <p className="text-center text-sm text-muted-foreground mt-4">{images[lightbox].alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
