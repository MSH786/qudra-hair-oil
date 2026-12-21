import styles from "./ProductDetail.module.css";
import Gallery from "./Gallery";
import BuyBox from "./BuyBox";
import ShareButton from "./ShareButton";
import { Icon } from "@/components/ui/Icon";
import { benefits, ingredients, policies, product, steps } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Product page jaisa section: bayen tasveerein, dayen price aur details
export default function ProductDetail() {
  const tabs = [
    ["How to use", <ol key="s" className={styles.steps}>{steps.map((s) => <li key={s.title}><b>{s.title}.</b> {s.text}</li>)}</ol>],
    ["How it works", <p key="w">{product.howItWorks}</p>],
    ["Ingredients", <ul key="i" className={styles.list}>{ingredients.map((x) => <li key={x.name}><b>{x.name}</b> ({x.ur}): {x.text}</li>)}</ul>],
    ["Benefits", <ul key="b" className={styles.list}>{benefits.map((x) => <li key={x.title}><b>{x.title}.</b> {x.text}</li>)}</ul>],
    [
      "Refund & return policy",
      <div key="r">
        {policies["return-policy"].body.map((p) => <p key={p}>{p}</p>)}
        <a href={`${base}/return-policy/`}>Read the full policy</a>
      </div>,
    ],
  ];

  return (
    <section id="product" className={`section ${styles.section}`} aria-labelledby="product-title">
      <div className={`wrap ${styles.grid}`}>
        <div data-reveal="left" className={styles.left}>
          <Gallery />
        </div>
        <div data-reveal="right">
          <BuyBox />
          <div className={styles.acc}>
            {tabs.map(([title, body], i) => (
              <details key={title} name="product-info" open={i === 0}>
                <summary>
                  {title}
                  <Icon name="close" className={styles.plus} />
                </summary>
                <div className={styles.body}>{body}</div>
              </details>
            ))}
          </div>
          <ShareButton />
        </div>
      </div>
    </section>
  );
}
