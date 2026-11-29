"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Official Adsterra GET CODE for this site (Popunder script URL and Smartlink URL). */
const POPUNDER_SRC = "https://abscloud.org/1/6c7266f7f99464d695fda6e31bab751e"; // popunder
const SMARTLINK_URL = "https://araplhn.org/4/374ab1146e570b3c3b1503ec16be1aca"; // smartlink

const LEGAL_PATHS = new Set(["about", "contact", "copyright", "privacy-policy", "terms-of-service"]);
let popunderLoaded = false;

function trimSlashes(value: string) {
  return value.replace(/^\/+|\/+$/g, "");
}

function isLegalPath(pathname: string | null) {
  const clean = trimSlashes(pathname || "");
  if (!clean) return false;
  return LEGAL_PATHS.has(clean) || LEGAL_PATHS.has(clean.split("/").pop() || "");
}

/** Only https links are ever rendered. */
function safeSmartlink(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname ? url.href : "";
  } catch {
    return "";
  }
}

// A complete guide section: exactly one H2, real prose, not a facts/sources box.
function isMainSection(section: Element) {
  const label = String(section.className) + " " + (section.getAttribute("aria-label") || "");
  return section.querySelectorAll("h2").length === 1 &&
    (section.textContent || "").trim().length >= 160 &&
    !/facts|game.info|meta|summary|stats|quick.info|source/i.test(label) &&
    !section.closest("nav, aside, footer");
}

/** The first guide section after the Native ad, so a guide section always separates the two ads. */
function findSmartlinkAnchor(main: Element) {
  const mains = Array.from(main.querySelectorAll("section, article")).filter((section) =>
    !section.closest("[data-adsterra-smartlink]") && !section.querySelector("h1") && isMainSection(section)
  ).filter((section, index, list) => !list.some((other, j) => j < index && other.contains(section)));
  const native = main.querySelector('[id^="container-"]');
  if (!native) return mains[1] || null;
  const before = mains.filter((section) => Boolean(section.compareDocumentPosition(native) & Node.DOCUMENT_POSITION_FOLLOWING)).length;
  return mains[before] || (before >= 2 ? mains[0] : null);
}

function smartlinkCard(href: string) {
  const card = document.createElement("aside");
  card.setAttribute("data-adsterra-smartlink", "");
  card.setAttribute("aria-label", "Advertisement");
  card.style.cssText = "width:100%;max-width:100%;margin:24px auto;padding:18px 20px;box-sizing:border-box;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-left:4px solid var(--accent,currentColor);border-radius:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;text-align:left;";
  const copy = document.createElement("div");
  copy.style.cssText = "flex:1 1 260px;min-width:0;";
  const label = document.createElement("div");
  label.textContent = "Sponsored · Advertisement";
  label.style.cssText = "font-size:11px;letter-spacing:.06em;text-transform:uppercase;opacity:.7;margin:0 0 6px;";
  const title = document.createElement("p");
  title.textContent = "Explore Sponsored Offers";
  title.style.cssText = "font-size:17px;font-weight:700;line-height:1.35;margin:0 0 4px;";
  const lead = document.createElement("p");
  lead.textContent = "Explore offers from our advertising partners. Opens an external website.";
  lead.style.cssText = "font-size:14px;line-height:1.5;opacity:.8;margin:0;";
  copy.append(label, title, lead);
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "sponsored nofollow noopener noreferrer";
  link.textContent = "View Sponsored Offers ↗";
  link.style.cssText = "flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 18px;border:2px solid currentColor;border-radius:10px;color:inherit;font-weight:700;font-size:15px;text-decoration:none;white-space:nowrap;max-width:100%;box-sizing:border-box;";
  link.addEventListener("click", () => {
    try {
      const tracker = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
      tracker?.("event", "smartlink_click", { placement: "after_native_section", page_path: window.location.pathname, transport_type: "beacon" });
    } catch {
      // Analytics must never block the link.
    }
  });
  card.append(copy, link);
  return card;
}

/**
 * Popunder and Smartlink. Banner, Native and Social Bar are loaded by the existing ad code and are not touched here.
 * Neither format is used on legal pages; Popunder loads once per page view (Adsterra applies its own frequency cap).
 */
export function AdsterraExtras() {
  const pathname = usePathname();
  useEffect(() => {
    if (isLegalPath(pathname)) return;
    if (POPUNDER_SRC && !popunderLoaded) {
      popunderLoaded = true;
      const script = document.createElement("script");
      script.setAttribute("data-cfasync", "false");
      script.src = POPUNDER_SRC;
      document.body.appendChild(script);
    }
    let card: HTMLElement | null = null;
    const frame = window.requestAnimationFrame(() => {
      const href = safeSmartlink(SMARTLINK_URL);
      const main = document.querySelector("main");
      if (!href || !main) return;
      const anchor = findSmartlinkAnchor(main);
      if (!anchor) return;
      document.querySelectorAll("[data-adsterra-smartlink]").forEach((node) => node.remove());
      card = smartlinkCard(href);
      anchor.insertAdjacentElement("afterend", card);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      card?.remove();
    };
  }, [pathname]);
  return null;
}
