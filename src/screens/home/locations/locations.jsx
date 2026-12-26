import styles from "./locations.module.css";
import { SectionHeader } from "../../../components/layout/section-header/sectionHeader";
import {
  Paragraph,
  Caption,
} from "../../../components/ui/typography/typography";
import { Container } from "../../../components/layout/container/container";
import { Stripes } from "../../../assets/graphics/stripes";
import { Button } from "../../../components/ui/button/button";
import { locations } from "../../../data/screens/locations";
import { Map } from "../../../components/ui/map/map";

export function Locations() {
  return (
    <div className={styles.container}>
      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <SectionHeader
            preHeader={"Local knowledge"}
            header={"Learn on familiar roads."}
          />

          <div className={styles.paragraphs}>
            <Paragraph>
              We provide driving lessons in Sunderland, and across our
              surrounding areas. Choose your location to find out about
              instructor availability.
            </Paragraph>
          </div>

          <ul className={styles.buttons}>
            {locations.map((loc) => (
              <li key={loc.position}>{loc.name}</li>
            ))}
          </ul>

          <div className={styles.link}>
            <Button to="/locations">Check your area</Button>
          </div>
        </div>

        <div className={styles.container__map}>
          <div className={styles.map}>
            <Stripes />
            <div>
              <Map />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
