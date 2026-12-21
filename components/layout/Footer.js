import styles from "./Footer.module.css";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { Icon, SocialIcon } from "@/components/ui/Icon";
import { nav, policies, site } from "@/lib/site";
import { waLink } from "@/lib/utils";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Dark brown footer: logo, links, policies, contact
export default function Footer({ home = true }) {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  const href = (h) => (home ? h : `${base}/${h}`);
  return (
    <footer className={styles.footer} id="contact">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.about}>
          <a href={href("#top")} className={styles.brand} aria-label={`${site.name}, home`}>
            <LogoMark size={54} />
            <Wordmark light />
          </a>
          <p className={`ur ${styles.ur}`} lang="ur" dir="rtl">
            {site.urduTagline}
          </p>
          <p>Herbal hair oil made with amla, rosemary, kalonji and methi. Order on WhatsApp and pay cash on delivery.</p>
          {socials.length > 0 && (
            <div className={styles.socials}>
              {socials.map(([name, url]) => (
                <a key={name} href={url} aria-label={name} {...ext}>
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          )}
        </div>

        <nav className={styles.col} aria-label="Quick links">
          <h3>Quick links</h3>
          {nav.slice(1, -1).map(([h, label]) => (
            <a key={h} href={href(h)}>
              {label}
            </a>
          ))}
          <a href={href("#order")}>Order form</a>
        </nav>

        <nav className={styles.col} aria-label="Customer care">
          <h3>Customer care</h3>
          {Object.entries(policies).map(([slug, p]) => (
            <a key={slug} href={`${base}/${slug}/`}>
              {p.title}
            </a>
          ))}
          <a href={href("#faq")}>FAQ</a>
        </nav>

        <div className={styles.col}>
          <h3>Contact us</h3>
          <a href={waLink()} className={styles.line} {...ext}>
            <Icon name="whatsapp" /> {site.phoneDisplay}
          </a>
          <a href={`tel:+${site.whatsapp}`} className={styles.line}>
            <Icon name="phone" /> Call {site.phoneDisplay}
          </a>
          {site.email && (
            <a href={`mailto:${site.email}`} className={styles.line}>
              <Icon name="mail" /> {site.email}
            </a>
          )}
          {site.city && (
            <span className={styles.line}>
              <Icon name="pin" /> {site.city}
            </span>
          )}
          <a href={waLink()} className={styles.waBtn} {...ext}>
            <Icon name="whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className={`wrap ${styles.bottom}`}>
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>Cash on delivery all over Pakistan</p>
      </div>
    </footer>
  );
}
