import { policies, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const root = site.url.replace(/\/$/, "");
  return [
    { url: `${root}/`, changeFrequency: "weekly", priority: 1 },
    ...Object.keys(policies).map((slug) => ({ url: `${root}/${slug}/`, changeFrequency: "yearly", priority: 0.3 })),
  ];
}
