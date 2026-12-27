import styles from "./footer.module.css";
import { routesConfig } from "../../data/routes.config";
import { Container } from "../../components/layout/container/container";
import { Button } from "../../components/ui/button/button";
import {
  Header,
  Caption,
  Paragraph,
} from "../../components/ui/typography/typography";
import { Logo } from "../../assets/graphics/logo";
import { NavLink } from "react-router";
import { companyConfig } from "../../data/company.config";

export function Footer() {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <footer className={styles.container}>
      <div className={styles.banner}>
        <Container className={styles.inner}>
          <ul className={styles.flex}>
            <li>
              <Header as="p">Your journey starts here.</Header>
              <Paragraph>
                Take the first step towards becoming a confident driver.
              </Paragraph>
            </li>
            <li>
              <Button to="/contact">Enquire about lessons</Button>
            </li>
          </ul>
        </Container>
      </div>

      <div className={styles.footer}>
        <Container className={styles.inner}>
          <ul className={styles.grid}>
            <li className={styles.logo__grid}>
              <div>
                <Logo />
                <Paragraph>{companyConfig.name}</Paragraph>
              </div>
              <Caption>
                Professional, friendly driving tuition. Helping learners across
                Sunderland and surrounding areas build confidence for the road
                ahead.
              </Caption>
            </li>
            <li className={styles.nav__grid}>
              <Caption>Explore {companyConfig.shortName}</Caption>
              <ul>
                {routesConfig.map(
                  (route) =>
                    route.footer && (
                      <li key={route.path}>
                        <NavLink to={route.path}>{route.label}</NavLink>
                      </li>
                    ),
                )}
              </ul>
            </li>
            <li className={styles.nav__grid}>
              <Caption>Get started</Caption>
              <ul>
                <li>
                  <NavLink to={"/lessons"}>Manual lessons</NavLink>
                </li>
                <li>
                  <NavLink to={"/lessons"}>Automatic lessons</NavLink>
                </li>
                <li>
                  <NavLink to={"/lessons"}>Intensive courses</NavLink>
                </li>
                <li>
                  <NavLink to={"/contact"}>Make an enquiry</NavLink>
                </li>
              </ul>
            </li>
          </ul>

          <div className={styles.container__copywrite}>
            <Caption>
              © {year} {companyConfig.name}
            </Caption>
            <Caption>
              Family-run. Veteran-owned. Based in the North East.
            </Caption>
          </div>
        </Container>
      </div>
    </footer>
  );
}
