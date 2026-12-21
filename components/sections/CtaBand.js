import styles from "./CtaBand.module.css";
import Button, { WhatsAppButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { product } from "@/lib/site";
import { delay, productMessage, rs } from "@/lib/utils";

const badges = [
  ["leaf", "100% herbal"],
  ["cash", "Cash on delivery"],
  ["truck", "Nationwide delivery"],
  ["whatsapp", "WhatsApp support"],
];

// "Ready to transform" wali patti
export default function CtaBand() {
  return (
    <section className={styles.band}>
      <div className={`wrap ${styles.inner}`}>
        <div>
          <h2 data-reveal="">Ready to transform your hair routine?</h2>
          <p data-reveal="" style={delay(80)}>
            {product.name}, {product.size}: <b>{rs(product.price)}</b>. Order today and pay when it reaches your door.
          </p>
          <div className={styles.cta} data-reveal="" style={delay(160)}>
            <WhatsAppButton message={productMessage(product)} variant="wa">
              Order on WhatsApp
            </WhatsAppButton>
            <Button href="#order" variant="line">
              Fill order form
            </Button>
          </div>
        </div>
        <ul className={styles.badges}>
          {badges.map(([icon, text], i) => (
            <li key={text} data-reveal="zoom" style={delay(120 + i * 90)}>
              <span>
                <Icon name={icon} />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
