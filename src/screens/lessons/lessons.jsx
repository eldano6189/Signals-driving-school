import styles from "./lessons.module.css";
import { PageHeader } from "../../components/page-header/pageHeader";
import { lessons } from "../../data/screens/lessons";
import { Card } from "./card/card";

export default function Lessons() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="Driving lessons"
        title="Find your route to driving."
        sentence="Manual, automatic or intensive tuition. We help you learn at the pace that works for you."
      />
      {lessons.map((lesson, i) => (
        <Card key={i} data={lesson} />
      ))}
    </div>
  );
}
