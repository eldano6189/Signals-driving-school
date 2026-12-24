import styles from "./faqCard.module.css";
import { Container } from "../container/container";
import { Button } from "../../ui/button/button";
import { Paragraph } from "../../ui/typography/typography";
import { useState } from "react";
import { Accordion } from "../../ui/accordion/accordion";
import { SectionHeader } from "../section-header/sectionHeader";

export function FaqCard({
  fill = "var(--bkgrd-clr-secondary)",
  preHeader,
  header,
  paragraphs,
  btnLabel,
  btnProps,
  accordionData,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className={styles.container} style={{ background: fill }}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <SectionHeader preHeader={preHeader} header={header} />

          <div className={styles.paragraphs}>
            {paragraphs &&
              paragraphs.map((para, i) => (
                <Paragraph key={i}>{para}</Paragraph>
              ))}
          </div>

          <div className={styles.button}>
            <Button {...btnProps}>{btnLabel}</Button>
          </div>
        </div>

        <div className={styles.container__questions}>
          <Accordion data={accordionData} />
        </div>
      </Container>
    </section>
  );
}
