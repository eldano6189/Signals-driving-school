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
              <Caption>Driving lessons in Sunderland</Caption>
            </div>
            <Hero>Your road. Your future.</Hero>
            <div className={styles.para}>
              <Paragraph>
                Learn to drive in Sunderland and the surrounding areas with
                friendly, family-run manual and automatic driving lessons
                tailored to your pace.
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
              srcSet="/images/hero-mobile.webp"
            />
            <img
              src="/images/hero_desktop.webp"
              alt="Signals driving school cars"
              fetchPriority="high"
            />
          </picture>
        </div>
      </Container>
    </section>
  );
}
