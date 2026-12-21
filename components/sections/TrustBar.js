import styles from "./TrustBar.module.css";
import { Icon } from "@/components/ui/Icon";
import { trust } from "@/lib/site";
import { delay } from "@/lib/utils";

// Hero ke neeche 5 icons ki patti
export default function TrustBar() {
  return (
    <section className={styles.bar} aria-label="Why order from Qudra">
      <ul className={`wrap ${styles.list}`}>
        {trust.map(([icon, title, text], i) => (
          <li key={title} data-reveal="" style={delay(i * 70)}>
            <span className={styles.icon}>
              <Icon name={icon} />
            </span>
            <span>
              <b>{title}</b>
              <small>{text}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
