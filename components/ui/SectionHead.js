import styles from "./SectionHead.module.css";
import { cx } from "@/lib/utils";

export default function SectionHead({ eyebrow, title, text, light, center }) {
  return (
    <div className={cx(styles.head, light && styles.light, center && styles.center)}>
      {eyebrow && (
        <p className={styles.eyebrow} data-reveal="">
          {eyebrow}
        </p>
      )}
      <h2 data-reveal="" style={{ "--d": "60ms" }}>
        {title}
      </h2>
      {text && (
        <p data-reveal="" style={{ "--d": "140ms" }}>
          {text}
        </p>
      )}
    </div>
  );
}
