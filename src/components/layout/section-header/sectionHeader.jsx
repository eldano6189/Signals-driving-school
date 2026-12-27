import styles from "./sectionHeader.module.css";
import { Header, Caption } from "../../ui/typography/typography";
import { Stripes } from "../../../assets/graphics/stripes";

export function SectionHeader({ preHeader, header, invert }) {
  return (
    <div className={styles.container}>
      <div className={styles.preheader}>
        <Stripes />
        <Caption
          style={{
            color: invert && "var(--font-clr-invert-secondary)",
          }}
        >
          {preHeader}
        </Caption>
      </div>
      <div className={styles.header}>
        <Header style={{ color: invert && "var(--font-clr-invert-main)" }}>
          {header}
        </Header>
      </div>
    </div>
  );
}
