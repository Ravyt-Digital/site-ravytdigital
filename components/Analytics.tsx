"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { metaEvents, type AnalyticsEvent } from "@/lib/analytics";

import {savedConsent, hasAttributionConsent} from "@/lib/privacy-consent";

// The existing Google tag is initialized by GTM. Do not configure a second page_view.
const GA4_ID = "G-ZVNJCHW09P";
const GTM_ID = "GTM-T9C5DS9C";
const META_PIXEL_ID = "2030474547612558";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
    __ravytGtmLoaded?: boolean;
    __ravytMetaPixelLoaded?: boolean;
  }
}

function consent() { return savedConsent() === "accepted"; }

function estimateEvent(name: "estimate_start" | "estimate_complete" | "estimate_copy" | "whatsapp_orcamento") {
  if (!consent()) return;
  // Never forward the anchor URL, the estimate summary or free text to Analytics.
  window.gtag?.("event", name, {send_to: GA4_ID, funnel: "site_estimate"});
}

// Every WhatsApp button and every sent form, so Google Ads can learn from all contacts.
function contactEvent(channel: "whatsapp" | "form") {
  if (!consent()) return;
  window.gtag?.("event", "contato_site", {send_to: GA4_ID, contact_channel: channel});
}

function send(event: AnalyticsEvent, path: string, context: Record<string, string> = {}) {
  if (!consent()) return;
  const eventId = crypto.randomUUID();
  const parameters = {page_path: path, ...context};
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event: "ravyt_"+event, event_id: eventId, ...parameters});
  const meta = metaEvents[event];
  // Scope dispatch to this Pixel, including an ID for browser/server deduplication.
  window.fbq?.(meta.custom ? "trackSingleCustom" : "trackSingle", META_PIXEL_ID,
    meta.eventName, parameters, {eventID: eventId});
  const payload = JSON.stringify({ event, path, event_id: eventId, ...context });
  if (navigator.sendBeacon?.("/api/analytics", new Blob([payload], { type: "application/json" }))) return;
  void fetch("/api/analytics", { method: "POST", headers: { "content-type": "application/json" }, body: payload, keepalive: true }).catch(() => {});
}

// gtag uses an Arguments object, unlike a dataLayer event object or an array.
function queueGoogleCommand() {
  // eslint-disable-next-line prefer-rest-params -- gtag requires the Arguments object.
  window.dataLayer.push(arguments);
}

function updateGoogleConsent(granted: boolean) {
  const ads = granted && hasAttributionConsent() ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || queueGoogleCommand;
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: "denied",
  });
}

function loadGoogleTagManager() {
  if (window.__ravytGtmLoaded) return;
  window.__ravytGtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

function loadMetaPixel() {
  if (window.__ravytMetaPixelLoaded) return;
  window.__ravytMetaPixelLoaded = true;
  const fbq = function (...args: unknown[]) {
    if ((fbq as typeof fbq & { callMethod?: (...values: unknown[]) => void }).callMethod) {
      (fbq as typeof fbq & { callMethod: (...values: unknown[]) => void }).callMethod(...args);
    } else {
      (fbq as typeof fbq & { queue: unknown[][] }).queue.push(args);
    }
  } as typeof window.fbq & { queue: unknown[][]; loaded: boolean; version: string };
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  // Disable automatic form/button discovery; explicit consented funnel events remain.
  window.fbq("set", "autoConfig", false, META_PIXEL_ID);
  window.fbq("init", META_PIXEL_ID);
}

export default function Analytics() {
  const path = usePathname();
  const viewedPath = useRef<string | null>(null);
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || queueGoogleCommand;
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });

    const applyConsent = (accepted: boolean) => {
      accepted = accepted && consent();
      updateGoogleConsent(accepted);
      window.fbq?.("consent", accepted ? "grant" : "revoke");
      if (accepted) {
        loadGoogleTagManager();
        loadMetaPixel();
      }
    };
    applyConsent(consent());
    const onConsent = (event: Event) => applyConsent((event as CustomEvent).detail === "accepted");
    window.addEventListener("ravyt:consent", onConsent);
    return () => window.removeEventListener("ravyt:consent", onConsent);
  }, []);
  useEffect(() => {
    if (viewedPath.current !== path) viewedPath.current = null;
    const view = () => {
      if (viewedPath.current !== path && consent()) {
        send("page_view", path);
        viewedPath.current = path;
      }
    };
    view();
    window.addEventListener("ravyt:consent", view);
    return () => window.removeEventListener("ravyt:consent", view);
  }, [path]);
  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a');
      const href = anchor?.getAttribute('href') ?? '';
      if (href.startsWith('https://wa.me/')) {
        if (anchor?.hasAttribute('data-contact-cta')) {
          const section = event.target.closest('section')?.id;
          const placement = section && ["inicio", "planos", "equipe", "contato"].includes(section) ? section : "outro";
          send("primary_cta_click", path, {cta_location: placement});
        }
        if (anchor?.hasAttribute("data-estimate-whatsapp") && !event.defaultPrevented) {
          estimateEvent("whatsapp_orcamento");
        }
        send("whatsapp_click", path, {contact_channel: "whatsapp"});
        if (!event.defaultPrevented) contactEvent("whatsapp");
      }
      else if (anchor?.hasAttribute('data-quote-cta')) send('quote_click', path);
    };
    const sales = (event: Event) => {
      const name = (event as CustomEvent).detail;
      if (name === "estimate_start" || name === "estimate_complete" || name === "estimate_copy") {
        estimateEvent(name);
      }
      if (name === "form_submit") contactEvent("form");
      if (['form_submit', 'diagnostic_complete', 'diagnostic_contact_request', 'estimate_start', 'estimate_complete', 'estimate_copy'].includes(name)) send(name, path);
    };
    document.addEventListener("click", click);
    window.addEventListener("ravyt:sales-event", sales);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("ravyt:sales-event", sales);
    };
  }, [path]);
  return null;
}
