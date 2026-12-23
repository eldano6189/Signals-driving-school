import styles from "./prices.module.css";
import { PageHeader } from "../../components/layout/page-header/pageHeader";
import { FaqCard } from "../../components/layout/faq-card/faqCard";
import { faq } from "../../data/screens/faq";
import { Options } from "./options/options";

export default function Prices() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="Prices & payments"
        title="Plan your lessons."
        sentence="Find a tuition option and get in touch for current prices, packages, and availability."
      />
      <Options />
      <FaqCard
        preHeader={"Packages and discounts"}
        header={"Make the most of your lessons."}
        paragraphs={[
          "Block booking options available. We also proudly offer discounts for eligible blue light workers. Contact us to discuss the latest packages and discounts.",
        ]}
        btnLabel={"Ask about packages"}
        btnProps={{ to: "/contact" }}
        accordionData={faq[2]}
      />
    </div>
  );
}
