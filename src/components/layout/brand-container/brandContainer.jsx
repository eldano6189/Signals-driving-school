import styles from "./brandContainer.module.css";
import { Stripes } from "../../../assets/graphics/stripes";

export function BrandContainer({ children, disable }) {
  return (
    <div className={styles.brand__container}>
      <Stripes />
      <div
        className={styles.window}
        style={{ pointerEvents: disable ? "none" : null }}
      >
        {children}
      </div>
    </div>
  );
}
