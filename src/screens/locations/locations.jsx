import styles from "./locations.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../context/context";
import { PageHeader } from "../../components/layout/page-header/pageHeader";
import { Stripes } from "../../assets/graphics/stripes";
import { Button } from "../../components/ui/button/button";
import { locations } from "../../data/screens/locations";
import { Container } from "../../components/layout/container/container";
import {
  Header,
  Paragraph,
  Caption,
} from "../../components/ui/typography/typography";
import Map from "../../components/ui/map/map";

export default function Locations() {
  const { selectedLocation, setSelectedLocation } = useContext(ContextProvider);

  return (
    <div className={styles.container}>
      <PageHeader
        page="Coverage areas"
        title="Local roads. Real confidence."
        sentence="Learn in Sunderland and the surrounding areas. Choose your location to ask about instructor availability."
      />

      <Container className={styles.inner}>
        <div className={styles.container__content}>
          <div className={styles.preheader}>
            <Stripes />
            <Caption>Where we teach</Caption>
          </div>

          <div className={styles.header}>
            <Header>Find your area.</Header>
          </div>

          <div className={styles.paragraphs}>
            <Paragraph>
              Select your town to prepare an enquiry. All locations are subject
              to instructor availability.
            </Paragraph>
          </div>

          <ul className={styles.buttons}>
            {locations.map((loc) => (
              <li key={loc.position}>
                <button
                  className={
                    selectedLocation === loc.name ? styles.activeLocation : null
                  }
                  onClick={() => setSelectedLocation(loc.name)}
                >
                  {loc.name}
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.link}>
            <Caption>Choose location</Caption>
            <Caption>Select an area above to get started.</Caption>
            <Button to="/contact">Make an enquiry</Button>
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
