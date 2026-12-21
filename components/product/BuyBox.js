"use client";
import { useEffect, useState } from "react";
import styles from "./BuyBox.module.css";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { product, site } from "@/lib/site";
import { addWorkingDays, discount, productMessage, QTY_EVENT, rs, shortDate, waLink } from "@/lib/utils";

const MAX = 10;

// Price, quantity, WhatsApp order, "Buy it now" aur delivery ka andaza
export default function BuyBox() {
  const [qty, setQty] = useState(1);
  const [dates, setDates] = useState(null);

  // Tareekhein sirf browser mein (warna build ki tareekh chhap jati)
  useEffect(() => {
    const now = new Date();
    const [a, b] = site.deliveryDays;
    setDates([now, addWorkingDays(now, 1), addWorkingDays(now, a), addWorkingDays(now, b)]);
  }, []);

  const buyNow = () => {
    window.dispatchEvent(new CustomEvent(QTY_EVENT, { detail: qty }));
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("o-name")?.focus({ preventScroll: true }), 700);
  };

  const steps = dates && [
    ["bag", "Order placed", shortDate(dates[0])],
    ["truck", "Dispatched", shortDate(dates[1])],
    ["box", "Delivered", `${shortDate(dates[2])} – ${shortDate(dates[3])}`],
  ];

  return (
    <div className={styles.box}>
      <p className={styles.brand}>Qudra · {product.size}</p>
      <h2 id="product-title" className={styles.title}>
        {product.name}
      </h2>

      <div className={styles.priceRow}>
        <span className={styles.price}>{rs(product.price)}</span>
        {product.was && (
          <>
            <s className={styles.was}>{rs(product.was)}</s>
            <span className={styles.off}>{discount(product)}% off</span>
          </>
        )}
      </div>
      <p className={styles.note}>Cash on delivery all over Pakistan. Delivery Rs {site.deliveryCharge}, free on orders of {rs(site.freeDeliveryFrom)} or more.</p>

      <ul className={styles.chips}>
        {product.highlights.map((h) => (
          <li key={h}>
            <Icon name="check" /> {h}
          </li>
        ))}
      </ul>

      <div className={styles.field}>
        <span className={styles.label}>Size</span>
        <span className={styles.option}>1 Bottle · {product.size}</span>
      </div>

      <div className={styles.field}>
        <span className={styles.label} id="qty-label">
          Quantity
        </span>
        <div className={styles.qty} role="group" aria-labelledby="qty-label">
          <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <output aria-live="polite">{qty}</output>
          <button type="button" aria-label="Increase quantity" disabled={qty >= MAX} onClick={() => setQty((q) => Math.min(MAX, q + 1))}>
            +
          </button>
        </div>
        {qty > 1 && <span className={styles.sum}>= {rs(product.price * qty)}</span>}
      </div>

      <div className={styles.actions}>
        <a className={styles.wa} href={waLink(productMessage(product, qty))} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Order on WhatsApp
        </a>
        <button type="button" className={styles.buy} onClick={buyNow}>
          Buy it now
        </button>
      </div>

      <div className={styles.timeline} aria-label="Estimated delivery">
        {(steps || [["bag", "Order placed", "Today"], ["truck", "Dispatched", "Next day"], ["box", "Delivered", `${site.deliveryDays[0]}–${site.deliveryDays[1]} days`]]).map(([icon, t, d]) => (
          <div key={t} className={styles.stop}>
            <span className={styles.dot}>
              <Icon name={icon} />
            </span>
            <b>{d}</b>
            <small>{t}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
