import styles from "./about.module.css";
import { PageHeader } from "../../components/page-header/pageHeader";
import { OurStory } from "./our-story/ourStory";
import { OurApproach } from "./our-approach/ourApproach";
import { Team } from "./team/team";

export default function About() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="About Signals"
        title="A driving school that gets you."
        sentence="A family-run, veteran-owned driving school with a passion for helping learners achieve their goals."
      />
      <OurStory />
      <OurApproach />
      <Team />
    </div>
  );
}
