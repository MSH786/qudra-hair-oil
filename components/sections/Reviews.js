import styles from "./Reviews.module.css";
import SectionHead from "@/components/ui/SectionHead";
import { WhatsAppButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { reviews } from "@/lib/site";
import { delay } from "@/lib/utils";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Sirf asli customer reviews (lib/site.js). Jab tak koi nahi, "apna review bhejein" card dikhta hai.
export default function Reviews() {
  return (
    <section className={`section ${styles.section}`} id="reviews">
      <div className="wrap">
        <SectionHead center eyebrow="Customer love" title="Real results from real customers" text="Photos and words shared by our customers, with their permission." />
        {reviews.length > 0 ? (
          <ul className={styles.grid}>
            {reviews.map((r, i) => (
              <li key={r.name + i} className={styles.card} data-reveal="" style={delay(i * 90)}>
                {r.photo && <img src={`${base}${r.photo}`} alt={`Hair of ${r.name} after using Qudra`} loading="lazy" />}
                <blockquote>
                  <span className={styles.quote} aria-hidden="true">“</span>
                  <p>{r.text}</p>
                  <cite>{r.name}</cite>
                </blockquote>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.invite} data-reveal="zoom">
            <span className={styles.icon}>
              <Icon name="spark" />
            </span>
            <h3>Using Qudra? Share your result</h3>
            <p>Send us a before and after photo or a short review on WhatsApp. With your permission, we will feature it here.</p>
            <WhatsAppButton variant="gold" message="Assalam o Alaikum! I want to share my review of Qudra Hair Oil.">
              Send your review
            </WhatsAppButton>
          </div>
        )}
      </div>
    </section>
  );
}
