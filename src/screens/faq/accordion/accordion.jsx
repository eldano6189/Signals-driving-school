import styles from "./accordion.module.css";
import { useState } from "react";
import { Header, Caption } from "../../../components/typography/typography";

export default function Accordion({ data }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <li className={styles.container} id={data.id}>
      <Header>{data.title}</Header>

      {data.questions.map((item, i) => {
        const isOpen = openIndex === i;

        return (
          <div className={styles.accordion} key={i}>
            <button onClick={() => setOpenIndex(isOpen ? null : i)}>
              <Caption>{item.question}</Caption>
              <div className={styles.chevron}>
                <div
                  className={
                    isOpen
                      ? `${styles.chevron__inner} ${styles.chevron__active}`
                      : styles.chevron__inner
                  }
                />
              </div>
            </button>
            {isOpen && (
              <div className={styles.tray}>
                <Caption>{item.answer}</Caption>
              </div>
            )}
          </div>
        );
      })}
    </li>
  );
}
