import styles from "./about.module.css";
import { PageHeader } from "../../components/layout/page-header/pageHeader";
import { SplitCard } from "../../components/layout/split-card/splitCard";
import { SimpleGridCard } from "../../components/layout/simple-grid-card/simpleGridCard";
import { companyConfig } from "../../data/company.config";

export default function About() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="About Signals"
        title="A driving school that gets you."
        sentence="A family-run, veteran-owned driving school with a passion for helping learners achieve their goals."
      />
      <SplitCard
        preHeader={"Our story"}
        header={"Built on trust. Driven by people."}
        paragraphs={[
          `${companyConfig.shortName} was founded by two British Army veterans and has grown into a family run driving school offering both manual and automatic tuition.`,
          "Our aim is to create a relaxed, supportive learning environment. Whether you're a complete beginner or returning to driving after a break, we're here to help you develop at your own pace.",
        ]}
        btnLabel={"Start your journey"}
        btnProps={{
          to: "/contact",
        }}
        imgProps={{
          src: "/images/instructorImg.webp",
          alt: "Signals driving school at work",
        }}
      />
      <SimpleGridCard
        dark
        preheader={"What matters to us"}
        header={"Our approach."}
        items={[
          {
            itemHeader: "Patience",
            paragraph:
              "We work with you at your pace. There is no need to feel embarrassed about being nervous.",
          },
          {
            itemHeader: "Professionalism",
            paragraph:
              "We are commited to providing supportive, professional tuition and helping you build real driving skills.",
          },
          {
            itemHeader: "Flexibility",
            paragraph:
              "Choose manual, automatic or intensive lessons, subject to instructor availability.",
          },
        ]}
      />
    </div>
  );
}
