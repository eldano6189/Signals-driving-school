import styles from "./team.module.css";
import { Container } from "../../../components/container/container";

export function Team() {
  return (
    <section className={styles.container}>
      <Container className={styles.inner}></Container>
    </section>
  );
}
