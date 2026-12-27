import styles from "./header.module.css";
import { NavLink, useLocation } from "react-router";
import { routesConfig } from "../../data/routes.config";
import { Logo } from "../../assets/graphics/logo";
import { Container } from "../../components/layout/container/container";
import { Button } from "../../components/ui/button/button";
import { Caption } from "../../components/ui/typography/typography";
import { Hamburger } from "../../components/ui/hamburger/hamburger";

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.ribbon}>
        <Container className={styles.ribbon__inner}>
          <Caption>Driving lessons in Sunderland and surrounding areas</Caption>
          <Caption>Family-run | Veteran-owned</Caption>
        </Container>
      </div>

      <div className={styles.nav}>
        <Container className={styles.nav__inner}>
          <div className={styles.container__logo}>
            <Logo />
          </div>

          <ul className={styles.container__links}>
            {routesConfig.map((route) => {
              return (
                route.header && (
                  <li
                    key={route.path}
                    className={
                      pathname === route.path ? styles.activeLink : null
                    }
                  >
                    <NavLink to={route.path}>{route.label}</NavLink>
                  </li>
                )
              );
            })}
          </ul>

          <div className={styles.container__hamburger}>
            <Hamburger />
          </div>

          <div className={styles.container__cta}>
            <Button to="/contact">Contact us</Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
