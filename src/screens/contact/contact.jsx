import styles from "./contact.module.css";
import { PageHeader } from "../../components/page-header/pageHeader";
import { Button } from "../../components/button/button";
import { Stripes } from "../../assets/svg-components/stripes";
import { Container } from "../../components/container/container";
import { CircleTick } from "../../assets/svg-components/circleTick";
import {
  Header,
  Caption,
  Paragraph,
  Subheader,
} from "../../components/typography/typography";
import { Form } from "../../components/form/form";

export default function Contact() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="contact & booking"
        title="Lets get you driving."
        sentence="Tell us a little about yourself and what you are looking for. We will help you find the right lesson option."
      />

      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>Reach out</Caption>
          </div>
          <div className={styles.header}>
            <Header>Make your first move.</Header>
          </div>
          <div className={styles.paragraphs}>
            <Paragraph>
              Whether you are learning for the first time, changing instructors
              or interested in an intensive course, we would love to hear from
              you.
            </Paragraph>
          </div>
          <ul className={styles.points}>
            <li>
              <CircleTick />
              <Paragraph>Manual and automatic lessons</Paragraph>
            </li>
            <li>
              <CircleTick />
              <Paragraph>Intensive driving courses</Paragraph>
            </li>
            <li>
              <CircleTick />
              <Paragraph>
                Block bookings and eligible blue light discouts
              </Paragraph>
            </li>
            <li>
              <CircleTick />
              <Paragraph>
                Lessons across Sunderland and surrounding areas
              </Paragraph>
            </li>
          </ul>
          <div className={styles.button}>
            <Button to={"/faq"}>Read our FAQ?</Button>
          </div>
        </div>

        <div className={styles.container__form}>
          <Form />
        </div>
      </Container>
    </div>
  );
}
