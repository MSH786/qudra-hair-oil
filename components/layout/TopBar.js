import styles from "./TopBar.module.css";
import { Icon, SocialIcon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { waLink } from "@/lib/utils";

const ext = { target: "_blank", rel: "noopener noreferrer" };

// Sab se upar sunehri patti: email, WhatsApp number, social icons
export default function TopBar() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <div className={styles.bar} id="top">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.side}>
          {site.email ? (
            <a href={`mailto:${site.email}`}>
              <Icon name="mail" /> {site.email}
            </a>
          ) : (
            <span>Cash on delivery all over Pakistan</span>
          )}
        </div>
        <p className={styles.center} style={{ margin: 0 }}>
          <a href={waLink()} {...ext}>
            Qudra official WhatsApp: <b>{site.phoneDisplay}</b>
          </a>
        </p>
        <div className={styles.side}>
          {socials.map(([name, url]) => (
            <a key={name} href={url} aria-label={name} {...ext}>
              <SocialIcon name={name} />
            </a>
          ))}
          {!socials.length && (
            <a href={waLink()} {...ext}>
              <Icon name="whatsapp" /> Order on WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
