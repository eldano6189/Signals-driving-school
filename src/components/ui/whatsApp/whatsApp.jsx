import styles from "./whatsApp.module.css";
import { WhatsAppIcon } from "../../../assets/icons/whatsAppIcon";
import { Stripes } from "../../../assets/graphics/stripes";
import { companyConfig } from "../../../data/company.config";

export function WhatsApp() {
  return (
    <div className={styles.container}>
      <a
        href={companyConfig.contact.whatsApp}
        aria-label="Contact Signals Driving School on WhatsApp"
      >
        <Stripes />
        <WhatsAppIcon />
      </a>
    </div>
  );
}
