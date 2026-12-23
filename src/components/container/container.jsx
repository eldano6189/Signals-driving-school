import styles from "./container.module.css";

export function Container({ children, className = "" }) {
  const classes = [styles.container, className].filter(Boolean).join(" ");

  return <div className={classes}>{children}</div>;
}
