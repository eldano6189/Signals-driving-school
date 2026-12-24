import styles from "./pageHeader.module.css";
import { Hero, Paragraph, Caption } from "../../ui/typography/typography";
import { Container } from "../container/container";
import { Stripes } from "../../../assets/graphics/stripes";

export function PageHeader({ page, title, sentence }) {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.title}>
            <Stripes />
            <Caption>{page}</Caption>
          </div>
          <Hero>{title}</Hero>
        </div>

        <div className={styles.para}>
          <Paragraph>{sentence}</Paragraph>
        </div>
      </Container>
    </section>
  );
}
