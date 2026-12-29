// Configuração
const CONFIG = {
  checkout: "https://chk.eduzz.com/1655515?a=904019",
  googleAds: "AW-18648762385",
  // Preencher quando existirem: rótulo da conversão de clique e propriedade do GA4.
  clickLabel: "",
  ga4: "",
};

const KEY = "fdb_consent_v1";
const CLICK_IDS = ["gclid", "gbraid", "wbraid"];
const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const params = new URLSearchParams(location.search);

function readChoice() {
  if (navigator.globalPrivacyControl === true) return "no";
  try { return localStorage.getItem(KEY); } catch { return null; }
}
let choice = readChoice();

// Leva a origem do clique até o checkout, para a venda ser ligada ao anúncio.
function checkoutUrl(place) {
  const url = new URL(CONFIG.checkout);
  for (const k of UTMS) if (params.get(k)) url.searchParams.set(k, params.get(k));
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", "formacaodebaba");
  if (!url.searchParams.has("utm_content")) url.searchParams.set("utm_content", place);
  if (choice !== "no") for (const k of CLICK_IDS) if (params.get(k)) url.searchParams.set(k, params.get(k));
  return url.toString();
}
const buttons = [...document.querySelectorAll("[data-checkout]")];
function refreshLinks() { for (const b of buttons) b.href = checkoutUrl(b.dataset.checkout); }

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
let loaded = false;
function loadGoogle() {
  if (loaded) return;
  loaded = true;
  gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", analytics_storage: "granted", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", CONFIG.googleAds);
  if (CONFIG.ga4) gtag("config", CONFIG.ga4);
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.googleAds;
  document.head.append(s);
}

for (const b of buttons) b.addEventListener("click", () => {
  if (choice !== "yes") return;
  gtag("event", "begin_checkout", { currency: "BRL", value: 289.9, cta: b.dataset.checkout, transport_type: "beacon" });
  if (CONFIG.clickLabel) gtag("event", "conversion", { send_to: CONFIG.googleAds + "/" + CONFIG.clickLabel, transport_type: "beacon" });
});

const banner = document.getElementById("consent");
function decide(value) {
  const before = choice;
  choice = value;
  try { localStorage.setItem(KEY, value); } catch {}
  banner.hidden = true;
  refreshLinks();
  if (value === "yes") loadGoogle();
  else if (before === "yes") location.reload();
}
document.getElementById("consent-yes").addEventListener("click", () => decide("yes"));
document.getElementById("consent-no").addEventListener("click", () => decide("no"));
document.getElementById("consent-open").addEventListener("click", () => { banner.hidden = false; document.getElementById("consent-no").focus(); });

refreshLinks();
if (choice === "yes") loadGoogle();
else if (choice !== "no") banner.hidden = false;
