import styles from "./options.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../../context/context";
import { Stripes } from "../../../assets/graphics/stripes";
import { Container } from "../../../components/layout/container/container";
import { Button } from "../../../components/ui/button/button";
import {
  Caption,
  Header,
  Paragraph,
  Subheader,
} from "../../../components/ui/typography/typography";

export function Options() {
  const { setSelectedLesson } = useContext(ContextProvider);

  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>Lesson options</Caption>
          </div>
          <div className={styles.header}>
            <Header>Choose your tuition.</Header>
          </div>
        </div>

        <ul className={styles.container__cards}>
          <li className={styles.card}>
            <div>
              <Subheader>Manual driving lessons</Subheader>
              <Paragraph>
                Learn clutch control, gear changes and all the skills you need
                for both manual and automatic driving.
              </Paragraph>
            </div>
            <div>
              <Subheader>Request current price</Subheader>
              <Caption>90-minute standard lesson</Caption>
              <Button
                to={"/contact"}
                onClick={() => setSelectedLesson("Manual")}
              >
                Get a quote
              </Button>
            </div>
          </li>
          <li className={styles.card}>
            <div>
              <Subheader>Automatic driving lessons</Subheader>
              <Paragraph>
                Spend less time thinking about gears and more time gaining
                confidence on the road.
              </Paragraph>
            </div>
            <div>
              <Subheader>Request current price</Subheader>
              <Caption>90-minute standard lesson</Caption>
              <Button
                to={"/contact"}
                onClick={() => setSelectedLesson("Automatic")}
              >
                Get a quote
              </Button>
            </div>
          </li>
          <li className={styles.card}>
            <div>
              <Subheader>Intensive driving courses</Subheader>
              <Paragraph>
                Make focused progress with a lesson plan tailored to your
                experience and availability.
              </Paragraph>
            </div>
            <div>
              <Subheader>Request current price</Subheader>
              <Caption>Course price agreed individually</Caption>
              <Button
                to={"/contact"}
                onClick={() => setSelectedLesson("Intensive")}
              >
                Get a quote
              </Button>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
