import styles from "./layout.module.css";
import { useOutlet, useLocation } from "react-router";
import { SEO } from "./seo/seo";
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { MobileNav } from "./mobile-nav/mobileNav";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { WhatsApp } from "../components/ui/whatsApp/whatsApp";

export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.layout}>
      <SEO />
      <Header />
      <MobileNav />
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
          });
        }}
      >
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, x: reduceMotion ? 0 : 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduceMotion ? 0 : -40 }}
          transition={{
            duration: reduceMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsApp />
    </div>
  );
}
