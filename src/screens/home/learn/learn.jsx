import styles from "./learn.module.css";
import { Container } from "../../../components/layout/container/container";
import { SectionHeader } from "../../../components/layout/section-header/sectionHeader";
import { Button } from "../../../components/ui/button/button";
import { BrandContainer } from "../../../components/layout/brand-container/brandContainer";
import {
  Paragraph,
  Subheader,
  Caption,
} from "../../../components/ui/typography/typography";

export function Learn() {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <SectionHeader
            preHeader={"Find your fit"}
            header={"Three ways to learn."}
          />
        </div>

        <ul className={styles.container__cards}>
          <li className={styles.card}>
            <BrandContainer>
              <img
                src="/images/manualImg.webp"
                alt="Manual gear stick to make card more obvious for learner drivers."
              />
            </BrandContainer>
            <div>
              <Subheader>Manual driving lessons</Subheader>
              <Paragraph>
                Learn clutch control, gear changes and all the skills you need
                for both manual and automatic driving.
              </Paragraph>
            </div>
            <div>
              <Button to={"/lessons"}>Explore lessons</Button>
            </div>
          </li>
          <li className={styles.card}>
            <BrandContainer>
              <img
                src="/images/autoImg.webp"
                alt="Automatic gear stick to make card more obvious for learner drivers."
              />
            </BrandContainer>
            <div>
              <Subheader>Automatic driving lessons</Subheader>
              <Paragraph>
                Spend less time thinking about gears and more time gaining
                confidence on the road.
              </Paragraph>
            </div>
            <div>
              <Button to={"/lessons"}>Explore lessons</Button>
            </div>
          </li>
          <li className={styles.card}>
            <BrandContainer>
              <img
                src="/images/intensiveImg.webp"
                alt="Intensive instructor course to make card more obvious for learner drivers."
              />
            </BrandContainer>
            <div>
              <Subheader>Intensive driving courses</Subheader>
              <Paragraph>
                Make focused progress with a lesson plan tailored to your
                experience and availability.
              </Paragraph>
            </div>
            <div>
              <Button to={"/lessons"}>Explore lessons</Button>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
