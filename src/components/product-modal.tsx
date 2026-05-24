import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MessageCircle, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface Product {
  title: string;
  desc: string;
  waDesc: string;
  images: string[];
  category: string;
  priceRange: string;
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return null;

  const prev = () => setActiveImage((i) => (i - 1 + product.images.length) % product.images.length);
  const next = () => setActiveImage((i) => (i + 1) % product.images.length);

  const waUrl = buildWhatsAppUrl(product.title, product.waDesc);

  return (
    <AnimatePresence>
      {/* ── Backdrop ── */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-end md:items-center justify-center md:p-4"
        onClick={onClose}
      >
        {/* ── Modal / Bottom Sheet ── */}
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="relative w-full md:max-w-4xl bg-[#111] border border-white/10 overflow-hidden
                     rounded-t-2xl md:rounded-none
                     max-h-[88vh] md:max-h-[90vh]
                     flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── Mobile: sticky header with drag handle + title + close ── */}
          <div className="md:hidden flex items-center justify-between px-4 pt-3 pb-3 border-b border-white/8 bg-[#111] sticky top-0 z-10 shrink-0">
            {/* Drag handle */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-white/20" />

            <div className="mt-1">
              <p className="text-[10px] text-primary font-semibold tracking-widest uppercase leading-none mb-0.5">
                {product.category}
              </p>
              <p className="text-sm font-display font-bold text-white leading-tight line-clamp-1">
                {product.title}
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/12 hover:bg-white/22 rounded-full flex items-center justify-center transition-colors shrink-0 ml-3"
            >
              <X size={15} className="text-white" />
            </button>
          </div>

          {/* ── Desktop: floating close button ── */}
          <button
            onClick={onClose}
            className="hidden md:flex absolute top-4 right-4 z-20 w-9 h-9 bg-white/10 hover:bg-white/20 items-center justify-center transition-colors"
          >
            <X size={18} className="text-white" />
          </button>

          {/* ── Scrollable content ── */}
          <div className="overflow-y-auto flex-1">
            <div className="grid md:grid-cols-2 gap-0">

              {/* Image Carousel */}
              <div className="relative bg-black overflow-hidden
                              h-52 md:h-auto md:aspect-square">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]}
                    alt={product.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Nav arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prev}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/90 flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft size={18} className="text-white" />
                    </button>
                    <button
                      onClick={next}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/90 flex items-center justify-center transition-colors"
                    >
                      <ChevronRight size={18} className="text-white" />
                    </button>
                  </>
                )}

                {/* Dots */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeImage ? "bg-primary w-5" : "bg-white/40 w-1.5"
                      }`}
                    />
                  ))}
                </div>

                {/* Thumbnails strip — desktop only */}
                <div className="hidden md:flex absolute bottom-0 left-0 right-0 gap-1 px-2 pb-10">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-14 h-14 shrink-0 overflow-hidden border-2 transition-all ${
                        i === activeImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Info panel */}
              <div className="p-5 md:p-8 flex flex-col justify-between gap-4">
                <div>
                  {/* Desktop-only title (mobile shows in sticky header) */}
                  <div className="hidden md:block mb-4">
                    <span className="text-xs text-primary font-semibold tracking-widest uppercase mb-2 block">
                      {product.category}
                    </span>
                    <h2 className="text-3xl font-display font-bold text-white leading-tight">
                      {product.title}
                    </h2>
                  </div>

                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
                    {product.desc}
                  </p>

                  {/* Price */}
                  <div className="border border-white/10 px-4 py-3 mb-4 bg-white/3 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Starting Price</p>
                    <p className="text-xl font-display font-bold text-secondary">{product.priceRange}</p>
                  </div>

                  {/* Features list */}
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "Custom sizes available on request",
                      "Multiple material options",
                      "Fast 5–10 day turnaround",
                      "Pan India shipping available",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA buttons */}
                <div className="flex flex-col gap-2 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 h-12 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold transition-colors w-full text-sm md:text-base"
                  >
                    <MessageCircle size={18} />
                    Buy Now on WhatsApp
                  </a>
                  <a
                    href="/quote"
                    className="flex items-center justify-center gap-2 h-10 border border-primary/40 text-primary hover:bg-primary/10 font-medium transition-colors w-full text-xs md:text-sm"
                  >
                    Request a Custom Quote
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export type { Product };
