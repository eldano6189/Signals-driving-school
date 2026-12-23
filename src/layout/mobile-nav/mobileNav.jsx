import styles from "./mobileNav.module.css";
import { useContext } from "react";
import { useLocation } from "react-router";
import { ContextProvider } from "../../context/context";
import { routes } from "../../data/routes";
import { Stripes } from "../../assets/svg-components/stripes";
import { Link } from "react-router";
import { Button } from "../../components/button/button";

export function MobileNav() {
  const { navOpen, setNavOpen } = useContext(ContextProvider);
  const { pathname } = useLocation();

  if (!navOpen) return;

  return (
    <div className={styles.container}>
      <div className={styles.menu}>
        <ul className={styles.navLinks}>
          {routes.pages.map(
            (route) =>
              route.navigation && (
                <li key={route.path}>
                  {pathname === route.path && <Stripes />}
                  <Link to={route.path} onClick={() => setNavOpen(false)}>
                    {route.label}
                  </Link>
                </li>
              ),
          )}
        </ul>
        <Button to={"/contact"} onClick={() => setNavOpen(false)}>
          Contact us
        </Button>
      </div>
    </div>
  );
}
