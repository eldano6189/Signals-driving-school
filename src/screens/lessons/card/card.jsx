import styles from "./card.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../../context/context";
import { Container } from "../../../components/container/container";
import { Stripes } from "../../../assets/svg-components/stripes";
import { CircleTick } from "../../../assets/svg-components/circleTick";
import { Button } from "../../../components/button/button";
import {
  Caption,
  Paragraph,
  Header,
} from "../../../components/typography/typography";

export function Card({ data }) {
  const { setSelectedLesson } = useContext(ContextProvider);

  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>{data.preHeader}</Caption>
          </div>
          <div className={styles.header}>
            <Header>{data.header}</Header>
          </div>
          <div className={styles.paragraphs}>
            {data.paragraphs.map((para, i) => (
              <Paragraph key={i}>{para}</Paragraph>
            ))}
          </div>
          <ul className={styles.points}>
            {data.points.map((point, i) => (
              <li key={i}>
                <CircleTick />
                <Paragraph>{point}</Paragraph>
              </li>
            ))}
          </ul>
          <div className={styles.button}>
            <Button
              to={"/contact"}
              onClick={() => setSelectedLesson(data.lesson)}
            >
              {data.buttonLabel}
            </Button>
          </div>
        </div>

        <div className={styles.container__img}>
          <div className={styles.img}>
            <Stripes />
            <img src={data.img} alt={data.header} />
          </div>
        </div>
      </Container>
    </section>
  );
}
