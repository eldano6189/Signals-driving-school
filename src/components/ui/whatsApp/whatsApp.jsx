import styles from "./whatsApp.module.css";
import { WhatsAppIcon } from "../../../assets/icons/whatsAppIcon";
import { Stripes } from "../../../assets/graphics/stripes";
import { companyConfig } from "../../../data/company.config";

export function WhatsApp() {
  return (
    <div className={styles.container}>
      <a href={companyConfig.contact.whatsApp}>
        <Stripes />
        <WhatsAppIcon />
      </a>
    </div>
  );
}
