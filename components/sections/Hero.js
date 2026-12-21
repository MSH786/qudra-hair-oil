import styles from "./Hero.module.css";
import Button, { WhatsAppButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import HeroArt from "@/components/art/HeroArt";
import { heroPoints, site, product } from "@/lib/site";
import { delay, productMessage } from "@/lib/utils";

// Pehla banner: script "Pure", bara serif heading, 4 gol sunehri icons, SHOP NOW
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`ur ${styles.ur} ${styles.in}`} lang="ur" dir="rtl">
            {site.urduTagline}
          </p>
          <h1 id="hero-title" className={`${styles.title} ${styles.in}`} style={delay(90)}>
            <span className={`script ${styles.script}`}>Pure</span>
            Herbal <b>hair oil</b>
          </h1>
          <p className={`${styles.lead} ${styles.in}`} style={delay(200)}>
            Amla, rosemary, kalonji and methi in pure coconut and almond oil. Massage it in two or three times a week for
            stronger roots and shiny hair.
          </p>
          <ul className={styles.points}>
            {heroPoints.map(([icon, a, b], i) => (
              <li key={icon} className={styles.in} style={delay(300 + i * 80)}>
                <span>
                  <Icon name={icon} />
                </span>
                <span>
                  {a}
                  <br />
                  {b}
                </span>
              </li>
            ))}
          </ul>
          <div className={`${styles.cta} ${styles.in}`} style={delay(640)}>
            <Button href="#product" variant="gold">
              Shop now
            </Button>
            <WhatsAppButton message={productMessage(product)} variant="outline">
              Order on WhatsApp
            </WhatsAppButton>
          </div>
          <p className={`${styles.tag} ${styles.in}`} style={delay(760)}>
            100% Herbal<i>|</i>Cash on delivery
          </p>
        </div>
        <div className={styles.art}>
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
