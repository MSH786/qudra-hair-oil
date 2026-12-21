import styles from "./Faq.module.css";
import SectionHead from "@/components/ui/SectionHead";
import { faqs } from "@/lib/site";
import { delay } from "@/lib/utils";

export default function Faq() {
  return (
    <section className="section cream" id="faq">
      <div className={`wrap ${styles.wrap}`}>
        <SectionHead center eyebrow="FAQ" title="Questions people ask" />
        <div className={styles.list}>
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" className={styles.item} data-reveal="" style={delay(i * 70)}>
              <summary>
                {f.q}
                <span className={styles.plus} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
