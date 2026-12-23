import styles from "./ourStory.module.css";
import { Container } from "../../../components/container/container";
import { Stripes } from "../../../assets/svg-components/stripes";
import { Button } from "../../../components/button/button";
import {
  Caption,
  Paragraph,
  Header,
} from "../../../components/typography/typography";

export function OurStory() {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>Our story</Caption>
          </div>
          <div className={styles.header}>
            <Header>Built on trust. Driven by people.</Header>
          </div>
          <div className={styles.paragraphs}>
            <Paragraph>
              Signals was founded by two British Army veterans and has grown
              into a family run driving school offering both manual and
              automatic tuition.
            </Paragraph>
            <Paragraph>
              Our aim is to create a relaxed, supportive learning environment.
              Whether you're a complete beginner or returning to driving after a
              break, we're here to help you develop at your own pace.
            </Paragraph>
          </div>
          <div className={styles.button}>
            <Button to={"/contact"}>Start your journey</Button>
          </div>
        </div>

        <div className={styles.container__img}>
          <div className={styles.img}>
            <Stripes />
            <img
              src="/images/placeholder.jpg"
              alt="Signals driving school at work"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
