import styles from "./accordion.module.css";
import { useState, useId } from "react";
import { Caption } from "../typography/typography";

export function Accordion({ data }) {
  const [openIndex, setOpenIndex] = useState(null);
  const id = useId();

  return (
    <div className={styles.container} id={data.id}>
      {data.questions.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `${id}-${i}`;

        return (
          <div className={styles.accordion} key={i}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-controls={panelId}
              aria-expanded={isOpen}
            >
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
            <div className={styles.tray} id={panelId} hidden={!isOpen}>
              <Caption>{item.answer}</Caption>
            </div>
          </div>
        );
      })}
    </div>
  );
}
