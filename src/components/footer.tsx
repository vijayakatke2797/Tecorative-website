import { useState } from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { icon: <Facebook size={18} />, href: "https://facebook.com/techorative", label: "Facebook", color: "#1877F2" },
  { icon: <Instagram size={18} />, href: "https://instagram.com/techorative", label: "Instagram", color: "#E1306C" },
  { icon: <Youtube size={18} />, href: "https://youtube.com/@techorative", label: "YouTube", color: "#FF0000" },
  { icon: <Linkedin size={18} />, href: "https://linkedin.com/company/techorative", label: "LinkedIn", color: "#0A66C2" },
];


const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "FAQs", href: "#" },
  { label: "Contact us", href: "/quote" },
];

const helpLinks = ["Cancellation Policy", "Refund Policy", "Exchange Policy", "Shipping Policy"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-background border-t border-foreground/10 relative z-10">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand + Contact */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <a href="/" className="text-lg font-display font-black tracking-widest text-foreground mb-3 block">
                TECH<span className="text-primary">ORATIVE</span>
              </a>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs leading-relaxed">
                India's premium 3D printing and laser cutting studio. Serving Aurangabad, Maharashtra and beyond.
              </p>

              {/* Contact details */}
              <div className="space-y-3 mb-7">
                <a href="mailto:hello@techorative.in" className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Mail size={14} className="text-primary shrink-0" />
                  hello@techorative.in
                </a>
                <a href="tel:+919309447210" className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Phone size={14} className="text-primary shrink-0" />
                  +91 93094 47210
                </a>
                <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
                  <span>Chhatrapati Sambhajinagar, Maharashtra 431003, India</span>
                </div>
              </div>

              {/* Social */}
              <div className="flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform hover:scale-110"
                    style={{ backgroundColor: s.color }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}>
              <h3 className="text-foreground font-bold text-sm uppercase tracking-wider mb-2">
                Stay Updated
              </h3>
              <p className="text-muted-foreground text-sm mb-5 max-w-xs">
                Get notified about new products, offers, and 3D printing tips.
              </p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-primary text-sm font-medium py-2"
                >
                  Thanks for subscribing!
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-3 max-w-xs">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your Email"
                    required
                    className="h-10 px-3 bg-transparent border border-foreground/20 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <button
                    type="submit"
                    className="h-10 px-6 bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors w-fit"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          {/* Quick Links + Get Help */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              <h4 className="text-foreground font-bold uppercase tracking-wider text-sm mb-5">Quick Links</h4>
              <ul className="space-y-2.5 mb-8">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`text-sm transition-colors ${
                        link.label === "Home" ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <h4 className="text-foreground font-bold uppercase tracking-wider text-sm mb-4">Get Help</h4>
              <ul className="space-y-2.5">
                {helpLinks.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Bottom bar */}
      <div className="border-t border-foreground/10">
        <div className="container mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Techorative, Aurangabad. All rights reserved.
          </p>
          <p> Designed & Developed by{" "}
  <a 
    href="https://vijayalaxmikatke.com" 
    target="_blank" 
    rel="noopener noreferrer"
    style={{ color: "#00FFFF", textDecoration: "none" }}
  >
    Vijayalaxmi Katke
  </a>
</p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
