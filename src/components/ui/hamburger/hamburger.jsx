import styles from "./hamburger.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../../context/context";

export function Hamburger() {
  const { navOpen, setNavOpen } = useContext(ContextProvider);

  return (
    <div className={styles.container}>
      <button
        className={styles.stripes}
        onClick={() => setNavOpen(!navOpen)}
        aria-expanded={navOpen}
        aria-label={navOpen ? "Close menu" : "Open menu"}
      >
        <div
          className={
            navOpen ? `${styles.stripe} ${styles.active}` : styles.stripe
          }
        ></div>
        <div
          className={
            navOpen ? `${styles.stripe} ${styles.active}` : styles.stripe
          }
        ></div>
        <div
          className={
            navOpen ? `${styles.stripe} ${styles.active}` : styles.stripe
          }
        ></div>
      </button>
    </div>
  );
}
