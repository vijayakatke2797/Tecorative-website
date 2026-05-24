import { useState } from "react";
import { motion } from "framer-motion";
import { Printer, Scissors, ArrowRight, Check, ExternalLink } from "lucide-react";
import ProductModal, { type Product } from "@/components/product-modal";

import pHex1 from "@/assets/images/p-hex-1.jpg";
import pHex2 from "@/assets/images/p-hex-2.jpg";
import pClock from "@/assets/images/p-clock-1.png";
import pPorscheKey from "@/assets/images/p-porsche-key.jpg";
import pKeyHolder1 from "@/assets/images/p-keyholder-1.jpg";
import pKeyHolder2 from "@/assets/images/p-keyholder-2.jpg";
import pKeyHolder3 from "@/assets/images/p-keyholder-3.jpg";
import pKeyHolder4 from "@/assets/images/p-keyholder-4.jpg";
import pCarLift1 from "@/assets/images/p-carlift-1.jpg";
import pCarLift4 from "@/assets/images/p-carlift-4.jpg";
import pCarLift5 from "@/assets/images/p-carlift-5.jpg";
import pGarage1 from "@/assets/images/p-garage-1.jpg";
import pGarage2 from "@/assets/images/p-garage-2.jpg";
import pRecaroCtrl2 from "@/assets/images/p-recaro-ctrl-2.jpg";
import pRecaroPhone2 from "@/assets/images/p-recaro-phone-2.jpg";
import pRecaroSeat from "@/assets/images/p-recaro-seat.jpg";

const services = [
  {
    Icon: Printer,
    title: "3D Printing Services",
    desc: "From functional engineering prototypes to beautiful decorative items. High-precision FDM and Resin printing.",
    list: ["FDM & Resin Printing", "Functional Prototypes", "Props & Cosplay", "Educational Models"],
    accent: "primary" as const,
    tag: "Most Popular",
  },
  {
    Icon: Scissors,
    title: "Laser Cutting & Engraving",
    desc: "Precise cutting and detailed engraving on a variety of materials for signage, gifts, and art.",
    list: ["Wood & Acrylic Cutting", "Custom Engravings", "Signage & Awards", "Personalized Gifts"],
    accent: "secondary" as const,
    tag: "Premium Finish",
  },
];

const products: Product[] = [
  {
    title: "Hexagonal Honeycomb Organizer",
    desc: "Modular honeycomb-shaped desk organizer with interconnecting hex cells. Black 3D printed frame with natural wood-finish center. Perfect for any desk or gaming setup.",
    waDesc: "I'm interested in the Hexagonal Honeycomb Desk Organizer.",
    category: "Home Decor",
    priceRange: "₹899 onwards",
    images: [pHex1, pHex2],
  },
  {
    title: "Decorative Tree Wall Clock",
    desc: "Artistic tree-shaped wall clock with leaf silhouette design. Textured black finish with white hands. Battery operated and ready to hang.",
    waDesc: "I'm interested in the Decorative Tree Wall Clock.",
    category: "Home Decor",
    priceRange: "₹799 onwards",
    images: [pClock],
  },
  {
    title: "Hot Wheels Car Lift Stands",
    desc: "1:64 scale scissor jack lift stands for Hot Wheels collectors. Black and red 3D printed. Elevates cars to create multi-level display. Set of 3.",
    waDesc: "I'm interested in the Hot Wheels Scissor Jack Lift Stands (set of 3).",
    category: "Miniatures & Figurines",
    priceRange: "₹299 per set",
    images: [pCarLift4, pCarLift5, pCarLift1],
  },
  {
    title: "Hot Wheels Garage Diorama",
    desc: "Detailed 1:64 scale garage diorama — brick wall, roller shutter door, and skylight. Perfect display case for your favourite Hot Wheels car.",
    waDesc: "I'm interested in the Hot Wheels Miniature Garage Diorama.",
    category: "Miniatures & Figurines",
    priceRange: "₹899 onwards",
    images: [pGarage1, pGarage2],
  },
  {
    title: "RECARO Seat Phone & Controller Stand",
    desc: "RECARO-inspired racing seat stand — holds your phone or PS4/PS5/Xbox controller in style. Black and red two-tone 3D printed. A must for every gaming desk.",
    waDesc: "I'm interested in the RECARO Racing Seat Stand (phone or controller).",
    category: "Tech Accessories",
    priceRange: "₹549 onwards",
    images: [pRecaroPhone2, pRecaroCtrl2, pRecaroSeat],
  },
  {
    title: "Key Holder with Coin Dispenser",
    desc: "Wall-mounted key holder with integrated coin/token dispenser and a mini display shelf. Black and red two-tone design. Dispenses one coin at a time.",
    waDesc: "I'm interested in the Key Holder with Coin Dispenser.",
    category: "Tools & Accessories",
    priceRange: "₹599 onwards",
    images: [pKeyHolder1, pKeyHolder2, pKeyHolder3, pKeyHolder4],
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Services() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="container mx-auto px-4 md:px-8">

      {/* ── Section header ── */}
      <div className="text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs text-primary font-semibold tracking-widest uppercase mb-3 block"
        >
          What We Offer
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-4xl md:text-5xl font-display font-bold"
        >
          Our <span className="text-primary">Services</span>
        </motion.h2>
      </div>

      {/* ── Service Cards ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-6 mb-24"
      >
        {services.map((svc, i) => {
          const isPrimary = svc.accent === "primary";
          const accentColor = isPrimary ? "rgba(0,229,255,1)" : "rgba(255,179,0,1)";
          const accentBg = isPrimary ? "rgba(0,229,255,0.06)" : "rgba(255,179,0,0.06)";
          const accentBorder = isPrimary ? "rgba(0,229,255,0.2)" : "rgba(255,179,0,0.2)";

          return (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden group rounded-none border border-foreground/8 bg-card"
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}
              />

              {/* Ghost icon background */}
              <div
                className="absolute bottom-0 right-0 w-52 h-52 flex items-end justify-end p-6 pointer-events-none transition-all duration-700 opacity-[0.04] group-hover:opacity-[0.08] group-hover:scale-110"
                style={{ color: accentColor }}
              >
                <svc.Icon strokeWidth={1} className="w-full h-full" />
              </div>

              {/* Tag chip */}
              <div className="absolute top-5 right-5">
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm"
                  style={{ background: accentBg, color: accentColor, border: `1px solid ${accentBorder}` }}
                >
                  {svc.tag}
                </span>
              </div>

              <div className="p-8 md:p-10 relative z-10">
                {/* Icon */}
                <div
                  className="w-14 h-14 flex items-center justify-center mb-7 rounded-sm"
                  style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
                >
                  <svc.Icon
                    className="w-7 h-7"
                    style={{ color: accentColor }}
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="text-2xl md:text-3xl font-display font-bold mb-3 text-foreground">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8">
                  {svc.desc}
                </p>

                {/* Divider */}
                <div className="h-px mb-6" style={{ background: accentBorder }} />

                {/* List */}
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {svc.list.map((item, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + j * 0.08 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
                      >
                        <Check
                          className="w-2.5 h-2.5"
                          style={{ color: accentColor }}
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ── Product Categories header ── */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs text-primary font-semibold tracking-widest uppercase mb-3 block"
          >
            Browse Range
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            What We <span className="text-primary">Create</span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground text-sm max-w-xs text-left md:text-right"
        >
          Click any product to view images and connect on WhatsApp
        </motion.p>
      </div>

      {/* ── Product Cards ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {products.map((product, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => setSelected(product)}
            className="group cursor-pointer border border-foreground/8 overflow-hidden bg-card"
          >
            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/3] bg-black/40">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-95"
              />

              {/* Gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Category chip */}
              <div className="absolute top-3 left-3">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-primary/15 border border-primary/30 text-primary px-2.5 py-1">
                  {product.category}
                </span>
              </div>

              {/* Hover overlay button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400">
                <span className="bg-primary text-primary-foreground px-5 py-2 font-semibold text-sm flex items-center gap-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  View Details <ArrowRight size={15} />
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4 border-t border-foreground/8">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h4 className="text-base font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                  {product.title}
                </h4>
                <span className="text-secondary text-sm font-bold whitespace-nowrap shrink-0">
                  {product.priceRange}
                </span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {product.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── View All Products CTA ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex justify-center mt-10"
      >
        <a
          href="/products"
          className="inline-flex items-center gap-3 border border-foreground/15 hover:border-primary/50 text-foreground hover:text-primary px-8 py-3.5 text-sm font-semibold transition-all duration-300 group"
        >
          <ExternalLink size={15} className="group-hover:rotate-12 transition-transform duration-300" />
          View All Our Products
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </motion.div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
