import styles from "./prices.module.css";
import { PageHeader } from "../../components/page-header/pageHeader";

export default function Prices() {
  return (
    <div className={styles.container}>
      <PageHeader
        page="Prices & payments"
        title="Plan your lessons."
        sentence="Find a tuition option and get in touch for current prices, packages, and availability."
      />
    </div>
  );
}
