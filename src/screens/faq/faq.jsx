import styles from "./faq.module.css";
import { PageHeader } from "../../components/layout/page-header/pageHeader";
import { Container } from "../../components/layout/container/container";
import { faq } from "../../data/screens/faq";
import { Accordion } from "../../components/ui/accordion/accordion";
import { Header } from "../../components/ui/typography/typography";

export default function FAQ() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="Frequently asked questions"
        title="Your questions, answered."
        sentence="Everything you need to know about getting started, lessons, payments, and practical driving tests."
      />

      <Container className={styles.inner}>
        <ul className={styles.container__quicklinks}>
          {faq.map((title, i) => (
            <li key={i}>
              <a href={`#${title.id}`}>{title.title}</a>
            </li>
          ))}
        </ul>

        <div className={styles.container__qustions}>
          {faq.map((faq, i) => (
            <div key={i}>
              <Header>{faq.title}</Header>
              <Accordion key={i} data={faq} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
