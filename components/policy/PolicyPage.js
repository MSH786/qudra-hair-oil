import styles from "./PolicyPage.module.css";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/Button";
import { policies, site } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const policyMeta = (slug) => ({
  title: `${policies[slug].title} | ${site.name}`,
  description: policies[slug].body[0],
  alternates: { canonical: `${slug}/` },
});

// Shipping / return / privacy pages ka aik hi dhancha
export default function PolicyPage({ slug }) {
  const p = policies[slug];
  return (
    <>
      <TopBar />
      <Header home={false} base={base} />
      <main className={styles.main}>
        <div className={`wrap ${styles.wrap}`}>
          <p className={styles.crumbs}>
            <a href={`${base}/`}>Home</a> / {p.title}
          </p>
          <h1>{p.title}</h1>
          {p.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <div className={styles.box}>
            <p>Questions about your order? Message us on WhatsApp at {site.phoneDisplay}.</p>
            <WhatsAppButton variant="wa">Chat on WhatsApp</WhatsAppButton>
          </div>
          <nav className={styles.others} aria-label="Other policies">
            {Object.entries(policies)
              .filter(([s]) => s !== slug)
              .map(([s, o]) => (
                <a key={s} href={`${base}/${s}/`}>
                  {o.title} →
                </a>
              ))}
          </nav>
        </div>
      </main>
      <Footer home={false} />
    </>
  );
}
