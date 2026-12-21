"use client";
import { useState } from "react";
import styles from "./Gallery.module.css";
import ProductShot, { shotList } from "@/components/art/ProductShots";
import { cx } from "@/lib/utils";

// Product ki 4 tasveerein: bari tasveer + neeche chhote thumbnails
export default function Gallery() {
  const [i, setI] = useState(0);
  const [name, label] = shotList[i];
  const go = (d) => setI((n) => (n + d + shotList.length) % shotList.length);

  return (
    <div className={styles.gallery}>
      <div
        className={styles.main}
        onTouchStart={(e) => (e.currentTarget.dataset.x = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - Number(e.currentTarget.dataset.x || 0);
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        <ProductShot key={name} name={name} label={label} className={styles.shot} />
        <button type="button" className={cx(styles.arrow, styles.prev)} aria-label="Previous image" onClick={() => go(-1)}>
          ‹
        </button>
        <button type="button" className={cx(styles.arrow, styles.next)} aria-label="Next image" onClick={() => go(1)}>
          ›
        </button>
        <span className={styles.count}>
          {i + 1} / {shotList.length}
        </span>
      </div>
      <div className={styles.thumbs} role="group" aria-label="Product images">
        {shotList.map(([n, l], k) => (
          <button key={n} type="button" className={cx(styles.thumb, k === i && styles.on)} aria-label={l} aria-pressed={k === i} onClick={() => setI(k)}>
            <ProductShot name={n} />
          </button>
        ))}
      </div>
    </div>
  );
}
