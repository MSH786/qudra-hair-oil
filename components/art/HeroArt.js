import { Bottle, Leaf, Sprig, Amla, Seeds, Drop } from "./Shapes";
import a from "./Art.module.css";

// Hero ki tasveer: sunehri mehrab (arch), patthar ka chabootra, bottles aur jari-bootiyan
export default function HeroArt() {
  return (
    <svg viewBox="0 0 560 540" role="img" aria-label="Qudra herbal hair oil bottles on a stone stand with amla, rosemary and kalonji">
      <defs>
        <radialGradient id="h-glow" cx=".5" cy=".45" r=".5">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset=".6" stopColor="#f3dca8" stopOpacity=".6" />
          <stop offset="1" stopColor="#f3dca8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="h-arch" x1="0" x2="1">
          <stop offset="0" stopColor="#a2722a" />
          <stop offset=".5" stopColor="#f3d68f" />
          <stop offset="1" stopColor="#a2722a" />
        </linearGradient>
        <linearGradient id="h-stone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f1e4c8" />
          <stop offset="1" stopColor="#cdb487" />
        </linearGradient>
        <linearGradient id="h-stone-side" x1="0" x2="1">
          <stop offset="0" stopColor="#b79c6c" />
          <stop offset=".5" stopColor="#d8c294" />
          <stop offset="1" stopColor="#a88d5d" />
        </linearGradient>
      </defs>
      <circle className={a.glow} cx="300" cy="240" r="250" fill="url(#h-glow)" />
      {/* sunehri arch */}
      <path className={a.draw} d="M120 470V250a180 180 0 0 1 360 0v220" fill="none" stroke="url(#h-arch)" strokeWidth="10" strokeLinecap="round" pathLength="1" />
      <path d="M140 470V252a160 160 0 0 1 320 0v218" fill="none" stroke="#e6bf76" strokeOpacity=".45" strokeWidth="1.5" />
      <Leaf x={60} y={250} r={-58} s={1.8} color="#4f7f35" className={a.sway} />
      <Leaf x={100} y={410} r={-100} s={1.5} color="#6c9a4b" className={a.swayR} />
      <Leaf x={510} y={420} r={-120} s={1.7} color="#4f7f35" className={a.sway} />
      <Leaf x={530} y={260} r={-128} s={1.3} color="#7aa85a" className={a.swayR} />
      <Sprig x={150} y={440} r={-22} s={1.25} n={11} className={a.sprig} />
      <Sprig x={440} y={448} r={18} s={1.15} n={10} className={a.sprig} />
      {/* chabootra */}
      <path d="M90 470v22q0 36 210 36t210-36v-22Z" fill="url(#h-stone-side)" />
      <ellipse cx="300" cy="470" rx="210" ry="36" fill="url(#h-stone)" />
      <Bottle size="100 ml" x={120} y={218} s={0.7} className={a.floatSlow} />
      <Bottle size="200 ml" x={232} y={92} s={1.06} className={a.float} />
      <Amla x={140} y={478} r={22} />
      <Amla x={182} y={492} r={17} />
      <Amla x={452} y={480} r={20} />
      <Seeds x={385} y={492} n={16} spread={30} />
      <Seeds x={250} y={502} n={10} spread={18} color="#c48a2c" />
      <Drop x={480} y={150} className={a.drip} />
      <Drop x={104} y={170} s={0.7} className={a.drip2} />
    </svg>
  );
}
