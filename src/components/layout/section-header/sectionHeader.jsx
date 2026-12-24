import styles from "./sectionHeader.module.css";
import { Header, Caption } from "../../ui/typography/typography";
import { Stripes } from "../../../assets/graphics/stripes";

export function SectionHeader({ preHeader, header }) {
  return (
    <div className={styles.container}>
      <div className={styles.preheader}>
        <Stripes />
        <Caption>{preHeader}</Caption>
      </div>
      <div className={styles.header}>
        <Header>{header}</Header>
      </div>
    </div>
  );
}
