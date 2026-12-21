import { Bottle, Leaf, Sprig, Amla, Seeds } from "./Shapes";
import { iconPaths } from "@/components/ui/Icon";

// Product gallery ki 4 tasveerein (600x600 SVG). Asli photos aa jayein to
// ProductGallery mein <img> se badal sakte hain.

const serif = { fontFamily: "var(--font-head), Georgia, serif" };
const sans = (w = 700) => ({ fontFamily: "var(--font-body), sans-serif", fontWeight: w });

function Bg({ id }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-bg`} cx=".5" cy=".42" r=".75">
          <stop offset="0" stopColor="#fff8e8" />
          <stop offset=".65" stopColor="#f6e4bd" />
          <stop offset="1" stopColor="#ebcf95" />
        </radialGradient>
        <linearGradient id={`${id}-stone`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#efe0c0" />
          <stop offset="1" stopColor="#c9ae7d" />
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill={`url(#${id}-bg)`} />
      <Leaf x={-10} y={70} r={30} s={1.6} color="#c9a25a" />
      <Leaf x={610} y={60} r={150} s={1.5} color="#c9a25a" />
    </>
  );
}

function Badge({ x, y, icon, a, b }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="26" fill="#fff" stroke="#c8963e" strokeWidth="2" />
      <svg x="-14" y="-14" width="28" height="28" viewBox="0 0 48 48" fill="none" stroke="#a2722a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {iconPaths[icon]}
      </svg>
      <text x="38" y="-3" fontSize="14" fill="#2b1d0f" style={sans(800)}>{a}</text>
      <text x="38" y="15" fontSize="14" fill="#2b1d0f" style={sans(800)}>{b}</text>
    </g>
  );
}

function Seal({ x, y }) {
  const teeth = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return `${(Math.cos(a) * 50).toFixed(1)},${(Math.sin(a) * 50).toFixed(1)} ${(Math.cos(a + 0.13) * 44).toFixed(1)},${(Math.sin(a + 0.13) * 44).toFixed(1)}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(-12)`}>
      <polygon points={teeth} fill="#c8963e" />
      <circle r="40" fill="#2b1d0f" stroke="#f3d68f" strokeWidth="2" />
      <text y="-6" textAnchor="middle" fontSize="20" fill="#f3d68f" style={serif}>100%</text>
      <text y="14" textAnchor="middle" fontSize="12" fill="#f3d68f" letterSpacing="1.5" style={sans(800)}>HERBAL</text>
    </g>
  );
}

function Title({ top = "QUDRA", main = "HAIR OIL", sub = "NOURISH · STRENGTHEN · SHINE" }) {
  return (
    <g>
      <text x="300" y="66" textAnchor="middle" fontSize="30" fill="#2b1d0f" letterSpacing="4" style={serif}>{top}</text>
      <text x="300" y="112" textAnchor="middle" fontSize="44" fill="#a2722a" letterSpacing="2" style={serif}>{main}</text>
      <text x="300" y="138" textAnchor="middle" fontSize="13" fill="#2b1d0f" letterSpacing="3" style={sans(800)}>{sub}</text>
    </g>
  );
}

function Stand({ id, y = 500, rx = 170 }) {
  return (
    <>
      <path d={`M${300 - rx} ${y}v18q0 30 ${rx} 30t${rx}-30v-18Z`} fill="#b99d6b" />
      <ellipse cx="300" cy={y} rx={rx} ry="30" fill={`url(#${id}-stone)`} />
    </>
  );
}

const shots = {
  main: (
    <>
      <Bg id="s1" />
      <Title />
      <Badge x={58} y={232} icon="root" a="Reduces" b="hair fall" />
      <Badge x={58} y={318} icon="sprout" a="Stimulates" b="growth" />
      <Badge x={58} y={404} icon="spark" a="Strong &" b="shiny hair" />
      <Seal x={500} y={250} />
      <Stand id="s1" />
      <Bottle size="200 ml" x={318} y={176} s={0.9} />
      <Sprig x={300} y={520} r={-30} s={0.9} n={9} />
      <Amla x={268} y={512} r={20} />
      <Amla x={515} y={505} r={18} />
      <Seeds x={470} y={520} n={14} spread={24} />
    </>
  ),
  herbs: (
    <>
      <Bg id="s2" />
      <Title top="MADE WITH" main="6 HERBS & OILS" sub="AMLA · ROSEMARY · KALONJI · METHI · COCONUT · ALMOND" />
      <Stand id="s2" y={505} rx={200} />
      <Leaf x={130} y={470} r={-70} s={1.3} color="#4f7f35" />
      <Leaf x={470} y={470} r={-110} s={1.3} color="#6c9a4b" />
      <Bottle size="200 ml" x={210} y={170} s={0.92} />
      <Sprig x={150} y={500} r={-18} s={1.1} n={10} />
      <Sprig x={455} y={505} r={16} s={1} n={9} />
      <Amla x={170} y={520} r={22} />
      <Amla x={210} y={530} r={17} />
      <Amla x={420} y={522} r={20} />
      <Seeds x={300} y={530} n={16} spread={34} />
      <Seeds x={480} y={530} n={12} spread={22} color="#c48a2c" />
    </>
  ),
  howto: (
    <>
      <Bg id="s3" />
      <Title top="HOW TO USE" main="4 EASY STEPS" sub="2–3 TIMES A WEEK" />
      {[
        ["drop", "Warm it", "in warm water"],
        ["root", "Apply", "to the scalp"],
        ["wave", "Massage", "5–10 minutes"],
        ["clock", "Leave", "2 hours, then wash"],
      ].map(([icon, a, b], i) => (
        <g key={a} transform={`translate(${60 + (i % 2) * 250} ${200 + Math.floor(i / 2) * 140})`}>
          <rect width="230" height="118" rx="18" fill="#fff" stroke="#e6bf76" strokeWidth="1.5" />
          <circle cx="48" cy="59" r="30" fill="#2b1d0f" />
          <svg x="30" y="41" width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="#f3d68f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {iconPaths[icon]}
          </svg>
          <text x="92" y="52" fontSize="13" fill="#a2722a" style={sans(800)}>STEP {i + 1}</text>
          <text x="92" y="74" fontSize="20" fill="#2b1d0f" style={serif}>{a}</text>
          <text x="92" y="94" fontSize="13" fill="#6d6152" style={sans(700)}>{b}</text>
        </g>
      ))}
      <Sprig x={80} y={580} r={-40} s={0.9} n={8} />
      <Amla x={540} y={560} r={22} />
    </>
  ),
  benefits: (
    <>
      <Bg id="s4" />
      <Stand id="s4" y={520} rx={130} />
      <Bottle size="200 ml" x={120} y={176} s={0.95} />
      <text x="360" y="120" fontSize="34" fill="#2b1d0f" style={serif}>Why Qudra?</text>
      {["Nourishes roots", "Stronger hair", "Less breakage", "Natural shine", "Calms the scalp", "Cash on delivery"].map((t, i) => (
        <g key={t} transform={`translate(362 ${170 + i * 58})`}>
          <circle cx="14" cy="0" r="14" fill="#c8963e" />
          <path d="m7 0 5 5 9-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="38" y="6" fontSize="18" fill="#2b1d0f" style={sans(800)}>{t}</text>
        </g>
      ))}
      <Amla x={100} y={530} r={20} />
      <Seeds x={330} y={540} n={12} spread={22} />
    </>
  ),
};

export const shotList = [
  ["main", "Qudra Herbal Hair Oil, 200 ml"],
  ["herbs", "Made with amla, rosemary, kalonji, methi, coconut and almond oil"],
  ["howto", "How to use in 4 steps"],
  ["benefits", "Benefits of Qudra Herbal Hair Oil"],
];

export default function ProductShot({ name, label, className }) {
  return (
    <svg className={className} viewBox="0 0 600 600" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {shots[name]}
    </svg>
  );
}
