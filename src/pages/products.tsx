import { useState, useMemo, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProductModal, { type Product } from "@/components/product-modal";
import { ArrowRight, Filter } from "lucide-react";

// ── Product photos ──
import pHex1 from "@/assets/images/p-hex-1.jpg";
import pHex2 from "@/assets/images/p-hex-2.jpg";
import pClock from "@/assets/images/p-clock-1.png";
import pClock2 from "@/assets/images/p-clock-2.jpg";
import pPorscheKey from "@/assets/images/p-porsche-key.jpg";
import pKeyHolder1 from "@/assets/images/p-keyholder-1.jpg";
import pKeyHolder2 from "@/assets/images/p-keyholder-2.jpg";
import pKeyHolder3 from "@/assets/images/p-keyholder-3.jpg";
import pKeyHolder4 from "@/assets/images/p-keyholder-4.jpg";
import pKeyHolder5 from "@/assets/images/p-keyholder-5.jpg";
import pCarLift1 from "@/assets/images/p-carlift-1.jpg";
import pCarLift2 from "@/assets/images/p-carlift-2.jpg";
import pCarLift3 from "@/assets/images/p-carlift-3.jpg";
import pCarLift4 from "@/assets/images/p-carlift-4.jpg";
import pCarLift5 from "@/assets/images/p-carlift-5.jpg";
import pGarage1 from "@/assets/images/p-garage-1.jpg";
import pGarage2 from "@/assets/images/p-garage-2.jpg";
import pRecaroCtrl1 from "@/assets/images/p-recaro-ctrl-1.jpg";
import pRecaroCtrl2 from "@/assets/images/p-recaro-ctrl-2.jpg";
import pRecaroPhone1 from "@/assets/images/p-recaro-phone-1.jpg";
import pRecaroPhone2 from "@/assets/images/p-recaro-phone-2.jpg";
import pRecaroSeat from "@/assets/images/p-recaro-seat.jpg";
import pDragon1 from "@/assets/images/p-dragon-1.jpg";
import pDragon2 from "@/assets/images/p-dragon-2.jpg";
import pDragon3 from "@/assets/images/p-dragon-3.jpg";
import pDragon4 from "@/assets/images/p-dragon-4.jpg";
import pGoku from "@/assets/images/p-goku.jpg";
import pF1Display from "@/assets/images/p-f1-display.jpg";
import pHwLogo from "@/assets/images/p-hw-logo.jpg";
import pNameplate from "@/assets/images/p-nameplate.jpg";
import pFlexToy from "@/assets/images/p-flex-toy.jpg";

const allProducts: Product[] = [
  // ── Home Decor ──
  {
    title: "Hexagonal Display Organizer",
    desc: "Modular honeycomb-shaped organizer — use it as a desk organizer with a wood-finish center cell, or configure it as a diecast / F1 car display shelf for 1:43 scale cars. Fully customizable cell count and layout. Perfect for desks, shelves, and collector setups.",
    waDesc: "I'm interested in the Hexagonal Display Organizer (desk or car display version).",
    category: "Home Decor",
    priceRange: "₹899 onwards",
    images: [pHex1, pF1Display, pHex2],
  },
  {
    title: "Decorative Tree Wall Clock",
    desc: "Artistic tree-shaped wall clock with leaf branches and bird silhouette. Textured black finish with white hands and red second hand. Battery operated, ready to hang.",
    waDesc: "I'm interested in the Decorative Tree Wall Clock.",
    category: "Home Decor",
    priceRange: "₹799 onwards",
    images: [pClock, pClock2],
  },
  {
    title: "Custom Name Plate",
    desc: "Personalized 3D printed name / desk plate in your custom name or text. Bold sculpted lettering stands upright on any flat surface. Great for offices, desks, and gifts.",
    waDesc: "I'm interested in a Custom Name Plate — personalized 3D printed name stand.",
    category: "Home Decor",
    priceRange: "₹399 onwards",
    images: [pNameplate],
  },
  {
    title: "Hot Wheels Logo Sign",
    desc: "3D printed Hot Wheels logo sign — two-tone black and white with raised lettering. Sits upright on any flat surface. A must-have display piece for any Hot Wheels collection room.",
    waDesc: "I'm interested in the Hot Wheels Logo Sign for display.",
    category: "Home Decor",
    priceRange: "₹349 onwards",
    images: [pHwLogo, pCarLift5],
  },

  // ── Miniatures & Figurines ──
  {
    title: "Flexi Articulated Dragon",
    desc: "Print-in-place articulated dragon — fully flexible and poseable right off the printer. Available in white, orange, and custom colors. Great desk toy and collector's piece. Multiple sizes available.",
    waDesc: "I'm interested in the Flexi Articulated Dragon — poseable 3D printed dragon.",
    category: "Miniatures & Figurines",
    priceRange: "₹599 onwards",
    images: [pDragon4, pDragon3, pDragon1, pDragon2],
  },
  {
    title: "Hot Wheels Scissor Jack Lift Stands",
    desc: "1:64 scale scissor jack car lift stands for Hot Wheels collectors. Black and red 3D printed. Elevate cars to create a multi-level display. Compatible with standard Hot Wheels cars. Set of 3.",
    waDesc: "I'm interested in the Hot Wheels Scissor Jack Lift Stands (set of 3).",
    category: "Miniatures & Figurines",
    priceRange: "₹299 per set",
    images: [pCarLift4, pCarLift5, pCarLift1, pCarLift2, pCarLift3],
  },
  {
    title: "Hot Wheels Miniature Garage Diorama",
    desc: "Detailed 1:64 scale garage diorama for your Hot Wheels collection. Features a brick-pattern back wall, corrugated roller shutter door, and skylight. Perfect display case for your favourite die-cast car.",
    waDesc: "I'm interested in the Hot Wheels Miniature Garage Diorama.",
    category: "Miniatures & Figurines",
    priceRange: "₹899 onwards",
    images: [pGarage1, pGarage2],
  },
  {
    title: "Goku Figurine",
    desc: "Highly detailed Goku (Dragon Ball Z) character figurine — Ultra Instinct pose on a sculpted base. 3D printed in white PLA. Can be painted or left as-is. Custom anime figurines available on request.",
    waDesc: "I'm interested in the Goku Figurine — 3D printed Dragon Ball Z character.",
    category: "Miniatures & Figurines",
    priceRange: "₹699 onwards",
    images: [pGoku],
  },
  {
    title: "Flexible Desk Toy",
    desc: "Print-in-place flexible desk toy with articulated tentacles/arms — fidget-friendly and fully poseable. Great stress reliever and conversation piece. Available in multiple colors.",
    waDesc: "I'm interested in the Flexible Desk Toy — articulated 3D printed fidget toy.",
    category: "Miniatures & Figurines",
    priceRange: "₹249 onwards",
    images: [pFlexToy],
  },
  // ── Tech Accessories ──
  {
    title: "RECARO Racing Seat Phone Stand",
    desc: "RECARO-inspired racing seat phone stand — holds your phone at a perfect viewing angle. Black and red two-tone 3D printed design. Doubles as a stylish desk statement piece. Fits all phone sizes.",
    waDesc: "I'm interested in the RECARO Racing Seat Phone Stand.",
    category: "Tech Accessories",
    priceRange: "₹549 onwards",
    images: [pRecaroPhone2, pRecaroPhone1, pRecaroSeat],
  },
  {
    title: "RECARO Racing Seat Controller Stand",
    desc: "RECARO-inspired racing seat controller holder — keeps your PS4 / PS5 / Xbox controller upright on your desk. Detailed roll-cage frame in red with black seat. A must for every gaming setup.",
    waDesc: "I'm interested in the RECARO Racing Seat Controller Stand.",
    category: "Tech Accessories",
    priceRange: "₹699 onwards",
    images: [pRecaroCtrl2, pRecaroCtrl1, pRecaroSeat],
  },
  {
    title: "Porsche Logo Keychain",
    desc: "Precision 3D printed Porsche crest keychain — detailed recreation of the iconic shield logo. White PLA with crisp edges and a keyring hole at the top. A perfect gift for any car enthusiast.",
    waDesc: "I'm interested in the Porsche Logo Keychain.",
    category: "Tech Accessories",
    priceRange: "₹199 onwards",
    images: [pPorscheKey],
  },

  {
    title: "Key Holder with Coin Dispenser",
    desc: "Wall-mounted key holder combined with a coin/token dispenser box. Black and red two-tone design. The dispenser holds coins in a tidy stack and releases one at a time. Includes a small display shelf for a miniature. Custom jersey keychains also available.",
    waDesc: "I'm interested in the Key Holder with Coin Dispenser.",
    category: "Home Decor",
    priceRange: "₹599 onwards",
    images: [pKeyHolder1, pKeyHolder5, pKeyHolder2, pKeyHolder3, pKeyHolder4],
  },
];

const FILTERS = ["All", "Home Decor", "Miniatures & Figurines", "Tech Accessories"];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function ProductsPage() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () => filter === "All" ? allProducts : allProducts.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      {/* ── Page Header ── */}
      <section className="relative pt-36 pb-12 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/3 left-1/3 w-[40vw] h-[25vw] bg-primary/8 rounded-full blur-[100px]" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-primary font-semibold tracking-widest uppercase mb-4 block"
          >
            Aurangabad, Maharashtra — Handcrafted by Techorative
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black text-foreground mb-4"
          >
            Our <span className="text-primary">Products</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            Every product is designed and 3D printed by us. Tap any item to view photos and order on WhatsApp.
          </motion.p>
        </div>
      </section>
      {/* ── Filter chips ── */}
      <div className="container mx-auto px-4 md:px-8 mb-8">
        <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">
          <Filter size={13} /> Filter by
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs font-semibold border transition-all duration-200 ${
                filter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-foreground/12 text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>
      {/* ── Product Grid ── */}
      <div className="container mx-auto px-4 md:px-8 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
          >
            {filtered.map((product, i) => (
              <Fragment key={`${product.title}-${i}`}>
                <motion.div
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelected(product)}
                  className="group cursor-pointer bg-card border border-foreground/8 overflow-hidden"
                >
                  {/* Image — no white cast gradient */}
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Subtle dark gradient at bottom only for text contrast */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Photo count badge */}
                    {product.images.length > 1 && (
                      <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 backdrop-blur-sm">
                        {product.images.length} photos
                      </div>
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20">
                      <span className="bg-primary text-primary-foreground px-4 py-2 text-xs font-bold flex items-center gap-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        View Details <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3 md:p-4">
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1">
                      {product.category}
                    </p>
                    <h3 className="text-sm md:text-base font-display font-bold text-foreground group-hover:text-primary transition-colors leading-tight mb-1">
                      {product.title}
                    </h3>
                    <p className="text-secondary text-xs font-bold mb-2">{product.priceRange}</p>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed hidden md:block">
                      {product.desc}
                    </p>
                  </div>
                </motion.div>

              </Fragment>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      {/* ── Custom Order CTA ── */}
      <div className="container mx-auto px-4 md:px-8 pb-24">
        <div className="border border-foreground/10 p-10 md:p-14 text-center relative overflow-hidden bg-card">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-transparent" />
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">Don't see what you need?</h2>
          <p className="text-muted-foreground mb-7 max-w-md mx-auto text-sm md:text-base">
            We print custom designs from your files. Share your idea and we'll bring it to life.
          </p>
          <a
            href="/quote"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-3.5 text-sm hover:bg-primary/90 transition-colors"
          >
            Request Custom Quote <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
      <Footer />
    </div>
  );
}
