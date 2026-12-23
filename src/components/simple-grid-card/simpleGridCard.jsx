import styles from "./simpleGridCard.module.css";
import { Container } from "../container/container";
import { Stripes } from "../../assets/svg-components/stripes";
import {
  Caption,
  Header,
  Subheader,
  Paragraph,
} from "../typography/typography";

export function SimpleGridCard({ preheader, header, items }) {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>{preheader}</Caption>
          </div>
          <div className={styles.header}>
            <Header>{header}</Header>
          </div>
        </div>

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
