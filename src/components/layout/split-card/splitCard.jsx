import styles from "./splitCard.module.css";
import { Container } from "../container/container";
import { Stripes } from "../../../assets/graphics/stripes";
import { CircleTick } from "../../../assets/icons/circleTick";
import { Button } from "../../ui/button/button";
import { Caption, Paragraph, Header } from "../../ui/typography/typography";

export function SplitCard({
  fill = "var(--bkgrd-clr-main)",
  preHeader,
  header,
  paragraphs,
  points,
  btnLabel,
  btnProps,
  children,
  imgProps,
}) {
  return (
    <section className={styles.container} style={{ background: fill }}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>{preHeader}</Caption>
          </div>
          <div className={styles.header}>
            <Header>{header}</Header>
          </div>
          <div className={styles.paragraphs}>
            {paragraphs &&
              paragraphs.map((para, i) => (
                <Paragraph key={i}>{para}</Paragraph>
              ))}
          </div>
          <ul className={styles.points}>
            {points &&
              points.map((point, i) => (
                <li key={i}>
                  <CircleTick />
                  <Paragraph>{point}</Paragraph>
                </li>
              ))}
          </ul>
          <div className={styles.button}>
            <Button {...btnProps}>{btnLabel}</Button>
          </div>
        </div>

        <div className={styles.container__visual}>
          {imgProps ? (
            <div className={styles.visual}>
              <Stripes />
              <div className={styles.skew}>
                <img {...imgProps} />
              </div>
            </div>
          ) : (
            children
          )}
        </div>
      </Container>
    </section>
  );
}
