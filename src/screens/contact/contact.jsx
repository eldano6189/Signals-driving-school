import styles from "./contact.module.css";
import { PageHeader } from "../../components/layout/page-header/pageHeader";
import { SplitCard } from "../../components/layout/split-card/splitCard";
import { Form } from "../../components/ui/form/form";

export default function Contact() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="contact & booking"
        title="Let's get you driving."
        sentence="Tell us a little about yourself and what you are looking for. We will help you find the right lesson option."
      />
      <SplitCard
        preHeader={"Reach out"}
        header={"Make your first move."}
        paragraphs={[
          "Whether you are learning for the first time, changing instructors or interested in an intensive course, we would love to hear from you.",
        ]}
        points={[
          "Manual and automatic lessons",
          "Intensive driving courses",
          "Block bookings and eligible Blue Light discounts",
          "Lessons across Sunderland and surrounding areas",
        ]}
        btnLabel={"Read our FAQs"}
        btnProps={{
          to: "/faq",
        }}
      >
        <Form />
      </SplitCard>
    </div>
  );
}
