import styles from "./lessons.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../context/context";
import { PageHeader } from "../../components/layout/page-header/pageHeader";
import { lessons } from "../../data/screens/lessons";
import { SplitCard } from "../../components/layout/split-card/splitCard";

export default function Lessons() {
  const { setSelectedLesson } = useContext(ContextProvider);

  return (
    <div className={styles.container}>
      <PageHeader
        page="Driving lessons"
        title="Find your route to driving."
        sentence="Manual, automatic or intensive tuition. We help you learn at the pace that works for you."
      />
      {lessons.map((lesson, i) => (
        <SplitCard
          fill={i % 2 && "var(--bkgrd-clr-secondary)"}
          key={i}
          preHeader={lesson.preHeader}
          header={lesson.header}
          paragraphs={lesson.paragraphs}
          points={lesson.points}
          btnLabel={lesson.buttonLabel}
          btnProps={{
            to: "/contact",
            onClick: () => setSelectedLesson(lesson.lesson),
          }}
          imgProps={{
            src: lesson.img,
            alt: lesson.header,
          }}
        />
      ))}
    </div>
  );
}
