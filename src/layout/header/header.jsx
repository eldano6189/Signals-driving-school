import styles from "./header.module.css";
import { NavLink, useLocation } from "react-router";
import { routes } from "../../data/routes";
import { Logo } from "../../assets/svg-components/logo";
import { Container } from "../../components/container/container";
import { Button } from "../../components/button/button";
import { Caption } from "../../components/typography/typography";
import { Hamburger } from "../../components/hamburger/hamburger";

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
            {routes.pages.map((route) => {
              return (
                route.navigation && (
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
