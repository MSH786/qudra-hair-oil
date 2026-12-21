# Qudra Hair Oil: Website (Next.js, sirf frontend)

Sirf aik product (Qudra Herbal Hair Oil, 200 ml, Rs 2,000) ki dukaan. Design Rivaaj Mahal ke
andaaz par hai (client ki farmaish), lekin saada. Order WhatsApp par aata hai: **0315-6055656**.

- Live: https://msh786.github.io/qudra-hair-oil/
- Code: https://github.com/MSH786/qudra-hair-oil

## Page par kya hai

1. **Top bar** (sunehri): WhatsApp number, social icons (jab links daalein).
2. **Header**: gol logo, menu, WhatsApp aur order icons. Mobile par menu button.
3. **Hero**: "Pure HERBAL HAIR OIL", 4 gol sunehri icons, Shop now + Order on WhatsApp.
4. **Trust patti**: herbal, cash on delivery, poore Pakistan mein delivery, WhatsApp, results.
5. **Product section** (Rivaaj ke product page jaisa):
   - 4 tasveeron ki gallery (swipe bhi hoti hai)
   - Price, 4 highlights, size, quantity (+/−)
   - **Order on WhatsApp** (quantity aur total ke sath message) aur **Buy it now** (order form par le jata hai, quantity sath)
   - Delivery ki tareekhein (order, dispatch, delivery): aaj ki tareekh se khud banti hain
   - Accordions: How to use, How it works, Ingredients, Benefits, Refund & return policy
   - Share button
6. Benefits, Ingredients, How to use
7. **Customer reviews**: sirf asli reviews. Jab tak koi nahi, "apna review WhatsApp par bhejein" card dikhta hai.
8. "Ready to transform your hair routine?" patti
9. **Order form**: naam, phone, city, address. Total khud banta hai, WhatsApp mein poora order type ho kar khulta hai.
10. FAQ, aur dark brown footer (links, policies, contact).
11. **Policy pages**: `/shipping-policy/`, `/return-policy/`, `/privacy-policy/`
12. Neeche kone mein **floating WhatsApp button**.

## Sab kuch aik file se: `lib/site.js`

Number, price, delivery charges, text, FAQ, policies, reviews, social links sab yahin hain.

```js
whatsapp: "923156055656",     // client ka number, bina + aur spaces
phoneDisplay: "0315-6055656",
price: 2000,
was: null,                    // cut price, e.g. 2499. null = koi discount nahi dikhta
socials: { Facebook: "", Instagram: "", TikTok: "", YouTube: "" }, // link daalein to icon aa jata hai
```

**Client se confirm karna baqi hai** (abhi sample hai):
- Delivery charge (Rs 200) aur free delivery kitne par (Rs 4,000)
- Ingredients ki asal list, aur fayde (sirf sach)
- Refund / shipping / privacy policy ka text
- Email, city, Facebook / Instagram / TikTok links

**Reviews:** sirf asli customer reviews daalein, customer ki ijazat ke sath. Photo `public/reviews/` mein rakhein:

```js
export const reviews = [
  { name: "Ayesha, Lahore", text: "Hair fall bohat kam ho gaya.", photo: "/reviews/ayesha.jpg" },
];
```

## Bottle aur packing stickers (`design/` folder)

Print ke liye tayyar (PDF printer ko dein, PNG WhatsApp par dikhane ke liye):

| File | Size | Kis liye |
|---|---|---|
| `design/bottle-label.pdf` | 160 × 70 mm (+3 mm bleed) | Bottle ke gird lapetne wala label |
| `design/seal-sticker.pdf` | 50 mm gol (+2 mm bleed) | Dhakkan / dabba seal karne ke liye |
| `design/packing-label.pdf` | 100 × 150 mm | Parcel par: From, To, COD amount, "Fragile" |

- Label ka size 200 ml amber bottle (qutr takreeban 58 mm) ke hisaab se hai. **Print se pehle bottle supplier / printer se size confirm karein.**
- Label par Batch no., Mfg. date, Exp. date ki jagah khali hai (har batch par likhein ya stamp karein).
- Text badalna ho to `design/src/*.html` edit karein, Chrome mein kholein, Print → Save as PDF (page size khud set hai).
- Fonts (`design/src/fonts/`) Google Fonts ke hain, SIL Open Font License, commercial use allowed.

## Computer par chalana

```bash
npm install
```

```bash
npm run dev
```

Browser mein `http://localhost:3000` kholein.

## Deploy (GitHub Pages)

Site `gh-pages` branch se chalti hai. `main` par kaam karne ke baad:

```bash
NEXT_PUBLIC_BASE_PATH=/qudra-hair-oil NEXT_PUBLIC_SITE_URL=https://msh786.github.io/qudra-hair-oil npm run build
```

Phir `out/` folder ka content (sath `.nojekyll` file) `gh-pages` branch par push kar dein.

> **basePath:** GitHub Pages project site `/qudra-hair-oil` subpath par chalti hai, is liye build ke
> waqt `NEXT_PUBLIC_BASE_PATH` set hota hai. Apna domain (`www.qudrahairoil.pk`) lagane ke baad
> dono variables khali chhor dein: tab site root `/` par hoti hai aur SEO wala link khud `https://www.qudrahairoil.pk` ho jata hai.

## Domain lagana (www.qudrahairoil.pk)

1. Domain khareedein (PKNIC ya koi Pakistani reseller).
2. GitHub repo → Settings → Pages → Custom domain → `www.qudrahairoil.pk`.
3. Domain panel ke DNS mein `www` ka CNAME `msh786.github.io` par lagayein (GitHub ki docs mein apex ke A records bhi hain).
4. Build bina `NEXT_PUBLIC_BASE_PATH` ke karein. "Enforce HTTPS" on kar dein.

Doosre free options: Cloudflare Pages ya Netlify (build: `npm run build`, output: `out`).

## Code ka structure

```
lib/
  site.js              <- SARI settings (sirf yahi edit karein)
  utils.js             <- WhatsApp link, Rs format, order message, delivery tareekhein
app/
  layout.js            <- fonts, SEO, link preview, floating button
  page.js              <- sections ko jorta hai
  globals.css          <- rang (gold, cream, dark brown) + scroll animation
  shipping-policy/ return-policy/ privacy-policy/
components/
  layout/   TopBar, Header, Footer
  sections/ Hero, TrustBar, Benefits, Ingredients, HowToUse, Reviews, CtaBand, Order, Faq
  product/  ProductDetail, Gallery, BuyBox, ShareButton, OrderForm
  policy/   PolicyPage
  ui/       Button, FloatingWhatsApp, SectionHead, Icon, Logo, ScrollReveal
  art/      Sprite (bottle), Shapes, HeroArt, ProductShots (gallery ki 4 tasveerein), IngredientArt
design/     bottle label, seal sticker, packing label (PDF + PNG + source)
public/og.jpg  <- WhatsApp/Facebook par link share karne par jo tasveer aati hai
```

Har component ki apni `.module.css` file hai.

## Asal product photos

Abhi product ki tasveerein SVG drawings hain (bottle ab label design jaisi hai). Asal photos aa jayein
to `public/` mein rakh kar `components/art/ProductShots.js` ki jagah `<img>` laga dein, ya mujhe bhej dein.

## Animations

- Hero: text aur icons ek ek kar ke aate hain, sunehri mehrab "draw" hoti hai, bottles tairti hain, patte hilte hain
- Scroll par har section fade/slide ho kar aata hai
- Gallery: tasveer badalne par fade, thumbnails, swipe
- Accordions aur FAQ smooth khulte hain
- Buttons par chamak, icons par hover
- Floating WhatsApp: pulse rings aur chat bubble
- "Reduce motion" wale phones par animations khud band
