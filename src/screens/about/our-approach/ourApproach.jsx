import styles from "./ourApproach.module.css";
import { Container } from "../../../components/container/container";
import { Stripes } from "../../../assets/svg-components/stripes";
import {
  Caption,
  Header,
  Subheader,
  Paragraph,
} from "../../../components/typography/typography";

export function OurApproach() {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>What matters to us</Caption>
          </div>
          <div className={styles.header}>
            <Header>Our approach.</Header>
          </div>
        </div>

        <ul className={styles.container__grid}>
          <li>
            <Subheader>Patience</Subheader>
            <Paragraph>
              We work with you at your pace. There is no need to feel
              embarrassed about being nervous.
            </Paragraph>
          </li>
          <li>
            <Subheader>Professionalism</Subheader>
            <Paragraph>
              We are commited to providing supportive, professional tuition and
              helping you build real driving skills.
            </Paragraph>
          </li>
          <li>
            <Subheader>Flexibility</Subheader>
            <Paragraph>
              Choose manual, automatic or intensive lessons, subject to
              instructor availability.
            </Paragraph>
          </li>
        </ul>
      </Container>
    </section>
  );
}
