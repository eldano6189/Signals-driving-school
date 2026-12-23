import styles from "./hero.module.css";
import { Container } from "../../../components/container/container";

export function Hero() {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}></Container>
    </section>
  );
}
