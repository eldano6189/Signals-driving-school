import styles from "./pageHeader.module.css";
import { Hero, Paragraph, Caption } from "../typography/typography";
import { Container } from "../container/container";
import { Stripes } from "../../assets/svg-components/stripes";

export function PageHeader({ page, title, sentence }) {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div>
          <Stripes />
          <Caption>{page}</Caption>
        </div>
        <Hero>{title}</Hero>
        <Paragraph>{sentence}</Paragraph>
      </Container>
    </section>
  );
}
