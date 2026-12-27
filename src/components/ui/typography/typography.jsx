import styles from "./typography.module.css";

export function Hero({
  children,
  as: Tag = "h1",
  className = "",
  variant = "main",
  ...props
}) {
  return (
    <Tag
      className={`${styles.hero} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Header({
  children,
  as: Tag = "h2",
  className = "",
  variant = "main",
  ...props
}) {
  return (
    <Tag
      className={`${styles.header} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Subheader({
  children,
  as: Tag = "h3",
  className = "",
  variant = "main",
  ...props
}) {
  return (
    <Tag
      className={`${styles.subheader} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Paragraph({
  children,
  as: Tag = "p",
  className = "",
  variant = "main",
  ...props
}) {
  return (
    <Tag
      className={`${styles.paragraph} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Caption({
  children,
  as: Tag = "p",
  className = "",
  variant = "main",
  ...props
}) {
  return (
    <Tag
      className={`${styles.caption} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
