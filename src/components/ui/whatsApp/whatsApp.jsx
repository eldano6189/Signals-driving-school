import styles from "./whatsApp.module.css";
import { WhatsAppIcon } from "../../../assets/icons/whatsAppIcon";
import { Stripes } from "../../../assets/graphics/stripes";

export function WhatsApp() {
  return (
    <div className={styles.container}>
      <a href="https://wa.me/447833252948">
        <Stripes />
        <WhatsAppIcon />
      </a>
    </div>
  );
}
