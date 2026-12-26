import styles from "./simpleGridCard.module.css";
import { Container } from "../container/container";
import { SectionHeader } from "../section-header/sectionHeader";
import { Subheader, Paragraph } from "../../ui/typography/typography";

export function SimpleGridCard({ preheader, header, items, dark }) {
  return (
    <section
      className={styles.container}
      style={{ background: dark && "var(--bkgrd-clr-secondary)" }}
    >
      <Container className={styles.inner}>
        <SectionHeader preHeader={preheader} header={header} />

        <ul className={styles.container__grid}>
          {items &&
            items.map((item, i) => (
              <li key={i}>
                <Subheader>{item.itemHeader}</Subheader>
                <Paragraph>{item.paragraph}</Paragraph>
              </li>
            ))}
        </ul>
      </Container>
    </section>
  );
}
