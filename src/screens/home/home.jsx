import styles from "./home.module.css";
import { SplitCard } from "../../components/layout/split-card/splitCard";
import { SimpleGridCard } from "../../components/layout/simple-grid-card/simpleGridCard";
import { FaqCard } from "../../components/layout/faq-card/faqCard";
import { faq } from "../../data/screens/faq";
import { HeroSection } from "./hero/hero";
import { Learn } from "./learn/learn";
import { Locations } from "./locations/locations";
import { Reviews } from "./reviews/reviews";
import { companyConfig } from "../../data/company.config";

export default function Home() {
  return (
    <div className={styles.container}>
      <HeroSection />
      <Learn />
      <SplitCard
        dark
        preHeader={"The signals difference"}
        header={"Good drivers start with good support."}
        paragraphs={[
          `Founded by two British Army veterans, ${companyConfig.shortName} is a family-run driving school built on patience, professionalism and genuine support.`,
          "From your first time behind the wheel to the day of your test, we focus on building the skills and confidence you need to drive independently.",
        ]}
        points={[
          "Manual and automatic tuition",
          "Friendly instruction at your own pace",
          "90-minute standard lessons",
        ]}
        btnLabel={"Get to know us"}
        btnProps={{ to: "/about" }}
        imgProps={{
          src: "/images/supportImg.webp",
          alt: "Driving instructor reviewing a lesson plan with a learner beside a blue Vauxhall Corsa",
        }}
      />
      <Locations />

      <SimpleGridCard
        preheader={"Ready when you are"}
        header={"From first lesson to test day."}
        items={[
          {
            itemHeader: "Find the right lessons",
            paragraph:
              "Tell us where you live, your availability and whether you prefer manual or automatic tuition.",
          },
          {
            itemHeader: "Build your confidence",
            paragraph:
              "Develop your driving skills through structured, supportive lessons at a pace that's right for you.",
          },
          {
            itemHeader: "Get test-ready",
            paragraph:
              "Work with your instructor to develop the consistency and confidence you need for your practical test.",
          },
        ]}
      />
      <Reviews />

      <FaqCard
        preHeader={"Frequently asked questions"}
        header={"Before you set off."}
        paragraphs={[
          "A few things to know before booking your first driving lesson.",
        ]}
        btnLabel={"All FAQs"}
        btnProps={{ to: "/faq" }}
        accordionData={faq[0]}
      />
    </div>
  );
}
