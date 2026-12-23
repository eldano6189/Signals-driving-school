import styles from "./noRoute.module.css";

import { PageHeader } from "../../components/page-header/pageHeader";
import { Stripes } from "../../assets/svg-components/stripes";
import { NoRouteLogo } from "../../assets/svg-components/noRoutelogo";
import { Button } from "../../components/button/button";
import { Container } from "../../components/container/container";
import {
  Header,
  Caption,
  Paragraph,
} from "../../components/typography/typography";

export function NoRoute() {
  return (
    <section className={styles.container}>
      <PageHeader
        page="404 - Page not found"
        title="Wrong turn?"
        sentence="We cant find the page you're looking for. It may have moved or the link may be out of date."
      />
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>Useful links</Caption>
          </div>
          <div className={styles.header}>
            <Header>Where to next?</Header>
          </div>
          <div className={styles.paragraphs}>
            <Paragraph>
              Head back to the homepage or explore our driving lessons.
            </Paragraph>
          </div>
          <div className={styles.button}>
            <Button to={"/"}>Back to home</Button>
            <Button to={"/lessons"}>Explore lessons</Button>
          </div>
        </div>

        <div className={styles.container__img}>
          <NoRouteLogo />
        </div>
      </Container>
    </section>
  );
}
