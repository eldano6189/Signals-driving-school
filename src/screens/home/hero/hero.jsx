import styles from "./hero.module.css";
import { Container } from "../../../components/layout/container/container";
import { Stripes } from "../../../assets/graphics/stripes";
import { Button } from "../../../components/ui/button/button";
import {
  Hero,
  Caption,
  Paragraph,
} from "../../../components/ui/typography/typography";

export function HeroSection() {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.header}>
            <div className={styles.title}>
              <Stripes />
              <Caption>Learn with signals</Caption>
            </div>
            <Hero>Your road. Your future.</Hero>
            <div className={styles.para}>
              <Paragraph>
                Manual and automatic driving lessons with a friendly, family-run
                driving school. Learn at your own pace and build confidence for
                life on the road.
              </Paragraph>
            </div>
          </div>

          <div className={styles.cta}>
            <Button to={"/contact"}>Book your first lesson</Button>
          </div>
        </div>
        <div className={styles.container__img}>
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/images/hero-mobile.png"
            />
            <img
              src="/images/hero_desktop.png"
              alt="Signals driving school cars"
            />
          </picture>
        </div>
      </Container>
    </section>
  );
}
