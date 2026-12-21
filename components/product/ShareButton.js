"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { product, site } from "@/lib/site";

// Phone par system share sheet, warna WhatsApp par link bhejna
export default function ShareButton() {
  const [msg, setMsg] = useState("");
  const share = async () => {
    const url = window.location.href.split("#")[0];
    const text = `${product.name}: ${site.tagline}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: site.name, text, url });
      } catch {}
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
    setMsg("Opening WhatsApp…");
    setTimeout(() => setMsg(""), 2500);
  };
  return (
    <button type="button" onClick={share} style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 18, padding: 0, border: 0, background: "none", color: "var(--primary)", fontWeight: 800, cursor: "pointer" }}>
      <Icon name="share" /> Share {msg && <small style={{ color: "var(--muted)" }}>{msg}</small>}
    </button>
  );
}
