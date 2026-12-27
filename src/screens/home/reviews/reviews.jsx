import styles from "./reviews.module.css";
import { useEffect, useState } from "react";
import { companyConfig } from "../../../data/company.config";
import { reviews } from "../../../data/screens/reviews";
import { Container } from "../../../components/layout/container/container";
import { Button } from "../../../components/ui/button/button";
import { SectionHeader } from "../../../components/layout/section-header/sectionHeader";
import { RemarksIcon } from "../../../assets/icons/remarksIcon";
import {
  Caption,
  Paragraph,
} from "../../../components/ui/typography/typography";
import { BrandContainer } from "../../../components/layout/brand-container/brandContainer";

export function Reviews() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    if (!reviews.length) return;

    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <ul className={styles.container__cards}>
          <li className={styles.card}>
            <div>
              <SectionHeader
                invert
                preHeader={"The pass moment"}
                header={"From learners like you."}
              />
              <div className={styles.container__rating}>
                <RemarksIcon />
                <div className={styles.rating} key={currentReview}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <div
                      key={i}
                      style={{
                        background:
                          i < reviews[currentReview].stars &&
                          "var(--brand-clr-secondary",
                      }}
                    />
                  ))}
                  <Paragraph>{reviews[currentReview].stars}/5</Paragraph>
                </div>
              </div>

              <div className={styles.container__content} key={currentReview}>
                <Paragraph>{reviews[currentReview].review}</Paragraph>
                <div className={styles.content__reviewer}>
                  <Paragraph>{reviews[currentReview].name}</Paragraph>
                  <Caption>{reviews[currentReview].testType}</Caption>
                </div>
              </div>
              <div className={styles.container__button}>
                <Button
                  href={companyConfig.reviews.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read all Google reviews
                </Button>
              </div>
            </div>
            <div className={styles.container__student}>
              <BrandContainer>
                <img
                  key={currentReview}
                  src={reviews[currentReview].img}
                  alt="Student with passed certificate looking happy"
                  loading="lazy"
                  decoding="async"
                />
              </BrandContainer>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
