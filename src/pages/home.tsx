import Hero from "@/components/hero";
import Gallery from "@/components/gallery";
import Services from "@/components/services";
import Workflow from "@/components/workflow";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function QuoteCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-black text-white mb-6"
        >
          Have a Project in Mind?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-lg max-w-xl mx-auto mb-10"
        >
          Tell us what you want to build — we'll handle the rest. Custom 3D printing and laser cutting, made to order.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/quote"
            className="inline-flex items-center justify-center gap-2 h-14 px-10 bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-colors"
          >
            Request a Quote <ArrowRight size={20} />
          </a>
          <a
            href="/products"
            className="inline-flex items-center justify-center gap-2 h-14 px-10 border border-white/20 text-white hover:bg-white/5 transition-colors font-medium"
          >
            Browse Products
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="services" className="relative z-10 bg-background pt-24 pb-12">
          <Services />
        </section>

        <section id="gallery" className="relative z-10 bg-background py-12">
          <Gallery />
        </section>

        <section id="workflow" className="relative z-10 bg-background py-12">
          <Workflow />
        </section>

        <section className="relative z-10 bg-background py-12">
          <Features />
        </section>

        <QuoteCTA />
      </main>

      <Footer />
    </div>
  );
}
