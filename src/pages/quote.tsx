import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import QuoteForm from "@/components/quote-form";
import { motion } from "framer-motion";

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      {/* Hero strip */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: "4rem 4rem",
        }} />
        <div className="absolute top-1/2 left-1/3 w-[30vw] h-[20vw] bg-primary/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-[20vw] h-[20vw] bg-secondary/10 rounded-full blur-[80px]" />

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-primary font-semibold tracking-widest uppercase mb-4 block"
          >
            Get in Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black mb-4 leading-tight text-[#00e6ff]"
          >
            Request a <span className="text-primary">Quote</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            Tell us about your project and we'll get back to you within 24 hours with a detailed quote.
          </motion.p>
        </div>
      </section>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="pb-24"
      >
        <QuoteForm />
      </motion.section>
      <Footer />
    </div>
  );
}
