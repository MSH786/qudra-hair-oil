"use client";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { nav, site } from "@/lib/site";
import { cx, waLink } from "@/lib/utils";

// home = true sirf main page par. Policy pages par links "/#product" ki tarah bante hain.
export default function Header({ home = true, base = "" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");
  const href = (h) => (home ? h : `${base}/${h}`);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        if (window.scrollY < 300) setActive("#top");
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (home)
      nav.forEach(([h]) => {
        const el = h !== "#top" && document.querySelector(h);
        if (el) io.observe(el);
      });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={cx("wrap", styles.inner)}>
        <button type="button" className={cx(styles.iconBtn, styles.burger)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? "close" : "menu"} />
        </button>

        <a href={href("#top")} className={styles.logo} aria-label={`${site.name}, home`}>
          <LogoMark />
          <span className="wm">
            <Wordmark />
          </span>
        </a>

        <nav id="main-nav" className={cx(styles.nav, open && styles.open)} aria-label="Main">
          {nav.map(([h, label], i) => (
            <a key={h} href={href(h)} style={{ "--i": i }} className={home && active === h ? styles.active : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className={styles.tools}>
          <a className={cx(styles.iconBtn, styles.wa)} href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <Icon name="whatsapp" />
          </a>
          <a className={styles.iconBtn} href={href("#order")} aria-label="Order form">
            <Icon name="bag" />
          </a>
        </div>
      </div>
    </header>
  );
}
