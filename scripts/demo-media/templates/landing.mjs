// Stand-ins for the bilingual landing pages (SantéDom): a home page and a
// services page, in French and in Arabic (right to left), on desktop and on
// phones. An invented home-care brand; no photograph and no phone number.
import { ARABIC, btn, chip, doc, esc, icon, logo, sk, statusBar } from "../kit.mjs";

const t = { bg: "#f6fafb", panel: "#ffffff", text: "#10262b", muted: "rgba(16,38,43,.6)", line: "rgba(16,38,43,.1)", deep: "#0f5d6b", accent: "#f08a3c", soft: "#e4f1f3" };

const COPY = {
  fr: { brand: "Soins Démo", nav: ["Accueil", "Services", "Comment ça marche", "Contact"], eyebrow: "Soins à domicile · démo", title: "Des soins à domicile, organisés simplement", call: "Appeler", callback: "Être rappelé", services: "Nos services", servicesLead: "Une équipe qui se déplace chez vous", items: ["Soins infirmiers", "Kinésithérapie", "Aide à la personne", "Prise de sang", "Garde de nuit", "Consultation"], trust: ["Équipe diplômée", "7 jours sur 7", "Devis clair"], visit: "Visite confirmée", bar: "Appeler maintenant" },
  ar: { brand: "رعاية تجريبية", nav: ["الرئيسية", "الخدمات", "كيف نعمل", "اتصل بنا"], eyebrow: "رعاية منزلية · عرض توضيحي", title: "رعاية صحية في المنزل، بكل بساطة", call: "اتصل", callback: "اطلب اتصالاً", services: "خدماتنا", servicesLead: "فريق يأتي إليك في المنزل", items: ["تمريض", "علاج طبيعي", "مساعدة منزلية", "تحليل دم", "رعاية ليلية", "استشارة"], trust: ["فريق مؤهل", "طوال الأسبوع", "أسعار واضحة"], visit: "تم تأكيد الزيارة", bar: "اتصل الآن" },
};

const SERVICE_ICONS = ["heart", "users", "home", "file", "calendar", "phone"];

function header(copy, { compact = false } = {}) {
  if (compact) {
    return `<div class="row" style="padding:8px 18px 12px;justify-content:space-between">${logo(copy.brand, { mark: t.deep, size: 15 })}${icon("menu")}</div>`;
  }
  return `<header class="row" style="height:76px;padding:0 72px;gap:38px;background:${t.panel};border-bottom:1px solid ${t.line}">
${logo(copy.brand, { mark: t.deep, size: 18 })}<nav class="row" style="gap:28px;font-size:14.5px;color:${t.muted}">${copy.nav.map((n, i) => `<span style="${i === 0 ? `color:${t.deep};font-weight:600` : ""}">${esc(n)}</span>`).join("")}</nav>
<span class="grow"></span><span class="row" style="gap:8px;font-size:13px;color:${t.muted}">${icon("globe", { size: 16 })}FR · AR</span>${btn(copy.call, { bg: t.accent, fg: "#fff", size: 14, pad: "11px 20px" })}</header>`;
}

/** An abstract illustration: a house, a care card and a confirmation card. */
function illustration(copy, { w = 560, h = 520 } = {}) {
  return `<div style="position:relative;width:${w}px;height:${h}px;flex:none">
<div style="position:absolute;inset:0;border-radius:36px;background:linear-gradient(150deg,#d9eef1,#b5dbe1);overflow:hidden">
<div style="position:absolute;width:${w * 0.7}px;height:${w * 0.7}px;border-radius:50%;right:-${w * 0.15}px;top:-${w * 0.12}px;background:radial-gradient(circle,#fff8,transparent 70%)"></div>
<div style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);display:grid;place-items:center;width:${w * 0.42}px;height:${w * 0.42}px;border-radius:40px;background:${t.deep};box-shadow:0 30px 60px rgba(15,93,107,.35)">${icon("home", { size: w * 0.2, color: "#fff", stroke: 1.4 })}</div>
<div style="position:absolute;left:58%;top:30%;display:grid;place-items:center;width:64px;height:64px;border-radius:20px;background:${t.accent};box-shadow:0 14px 30px rgba(240,138,60,.4)">${icon("heart", { size: 30, color: "#fff" })}</div>
</div>
<div class="row" style="position:absolute;inset-inline-start:-36px;bottom:70px;gap:12px;padding:14px 18px;border-radius:18px;background:#fff;box-shadow:0 20px 40px rgba(16,38,43,.14)"><span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:#e6f7ee">${icon("check", { size: 20, color: "#1c8a4a", stroke: 2.4 })}</span><div class="col" style="gap:6px"><b style="font-size:14px">${esc(copy.visit)}</b>${sk(110, { h: 6 })}</div></div>
<div class="col" style="position:absolute;inset-inline-end:-24px;top:56px;gap:8px;padding:14px 16px;border-radius:18px;background:#fff;box-shadow:0 20px 40px rgba(16,38,43,.14)">${sk(120, { h: 7, o: 0.3 })}<span class="row" style="gap:4px">${[0, 1, 2, 3, 4].map(() => icon("star", { size: 13, color: t.accent })).join("")}</span></div>
</div>`;
}

function trustRow(copy) {
  return `<div class="row" style="gap:26px">${copy.trust.map((x, i) => `<span class="row" style="gap:9px;font-size:14px;font-weight:600">${icon(["check", "calendar", "file"][i], { size: 18, color: t.deep })}${esc(x)}</span>`).join("")}</div>`;
}

function homeDesktop(lang) {
  const copy = COPY[lang];
  const rtl = lang === "ar";
  return doc({
    w: 1440,
    h: 900,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    dir: rtl ? "rtl" : "ltr",
    lang,
    font: rtl ? ARABIC : undefined,
    body: `${header(copy)}
<section class="row" style="padding:70px 72px;gap:70px;align-items:center">
<div class="col grow" style="gap:24px">${chip(copy.eyebrow, { bg: t.soft, fg: t.deep })}
<h1 style="font-size:58px;line-height:1.08;font-weight:700;letter-spacing:${rtl ? 0 : "-.025em"}">${esc(copy.title)}</h1>
<div class="col" style="gap:10px">${sk("88%", { h: 9 })}${sk("70%", { h: 9 })}</div>
<div class="row" style="gap:12px;margin-top:6px">${btn(copy.call, { bg: t.accent, fg: "#fff", size: 16, pad: "15px 28px" })}${btn(copy.callback, { bg: "transparent", fg: t.deep, border: `1.5px solid ${t.deep}`, size: 16, pad: "14px 26px" })}</div>
<div style="margin-top:22px">${trustRow(copy)}</div></div>
${illustration(copy)}
</section>`,
  });
}

function serviceCard(copy, i, { compact = false } = {}) {
  return `<div class="col" style="gap:14px;padding:${compact ? 16 : 24}px;border-radius:20px;background:#fff;border:1px solid ${t.line};box-shadow:0 10px 30px rgba(16,38,43,.05)">
<span style="width:${compact ? 42 : 52}px;height:${compact ? 42 : 52}px;border-radius:14px;display:grid;place-items:center;background:${i % 2 ? "#fdeee2" : t.soft}">${icon(SERVICE_ICONS[i], { size: compact ? 20 : 24, color: i % 2 ? t.accent : t.deep })}</span>
<b style="font-size:${compact ? 16 : 18}px">${esc(copy.items[i])}</b><div class="col" style="gap:8px">${sk("92%", { h: 7 })}${sk("66%", { h: 7 })}</div></div>`;
}

function servicesDesktop(lang) {
  const copy = COPY[lang];
  const rtl = lang === "ar";
  return doc({
    w: 1440,
    h: 900,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    dir: rtl ? "rtl" : "ltr",
    lang,
    font: rtl ? ARABIC : undefined,
    body: `${header(copy)}
<section class="col" style="padding:56px 72px;gap:34px">
<div class="row" style="justify-content:space-between;align-items:flex-end"><div class="col" style="gap:12px">${chip(copy.eyebrow, { bg: t.soft, fg: t.deep })}<h1 style="font-size:46px;font-weight:700;letter-spacing:${rtl ? 0 : "-.02em"}">${esc(copy.services)}</h1><span style="font-size:17px;color:${t.muted}">${esc(copy.servicesLead)}</span></div>${btn(copy.callback, { bg: t.deep, fg: "#fff", size: 15, pad: "14px 24px" })}</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px">${[0, 1, 2, 3, 4, 5].map((i) => serviceCard(copy, i)).join("")}</div>
</section>`,
  });
}

function phoneDoc(lang, body) {
  const rtl = lang === "ar";
  return doc({ w: 780, h: 1688, scale: 2, bg: t.bg, fg: t.text, tone: "light", dir: rtl ? "rtl" : "ltr", lang, font: rtl ? ARABIC : undefined, body: `${statusBar()}${body}` });
}

function homePhone(lang) {
  const copy = COPY[lang];
  const rtl = lang === "ar";
  return phoneDoc(
    lang,
    `${header(copy, { compact: true })}
<div class="col" style="padding:8px 20px;gap:16px">${chip(copy.eyebrow, { bg: t.soft, fg: t.deep, size: 11 })}
<h1 style="font-size:32px;line-height:1.12;font-weight:700;letter-spacing:${rtl ? 0 : "-.02em"}">${esc(copy.title)}</h1>
<div class="col" style="gap:8px">${sk("92%", { h: 8 })}${sk("70%", { h: 8 })}</div>
${btn(copy.call, { bg: t.accent, fg: "#fff", size: 16, pad: "15px" }).replace("display:inline-flex", "display:flex")}
<div class="col" style="gap:7px;align-items:center">${sk(150, { h: 7, o: 0.25 })}${sk(150, { h: 7, o: 0.25 })}</div>
${btn(copy.callback, { bg: "transparent", fg: t.deep, border: `1.5px solid ${t.deep}`, size: 15, pad: "13px" }).replace("display:inline-flex", "display:flex")}
<div style="display:grid;place-items:center;margin-top:8px">${illustration(copy, { w: 300, h: 260 })}</div></div>`,
  );
}

function servicesPhone(lang, { sticky = false } = {}) {
  const copy = COPY[lang];
  const rtl = lang === "ar";
  const top = sticky
    ? `<div class="col" style="padding:4px 18px;gap:12px">${[3, 4, 5].map((i) => serviceCard(copy, i, { compact: true })).join("")}</div>`
    : `<div class="col" style="padding:8px 18px;gap:14px"><h1 style="font-size:32px;font-weight:700;letter-spacing:${rtl ? 0 : "-.02em"}">${esc(copy.services)}</h1><span style="font-size:15px;color:${t.muted}">${esc(copy.servicesLead)}</span>${[0, 1].map((i) => serviceCard(copy, i, { compact: true })).join("")}</div>`;
  const bar = sticky
    ? `<div class="row" style="position:absolute;left:0;right:0;bottom:0;gap:10px;padding:12px 16px 22px;background:#fff;border-top:1px solid ${t.line};box-shadow:0 -10px 30px rgba(16,38,43,.1)">${btn(copy.bar, { bg: t.accent, fg: "#fff", size: 15, pad: "14px" }).replace("display:inline-flex", "display:flex;flex:1")}<span style="width:50px;height:50px;border-radius:999px;display:grid;place-items:center;border:1.5px solid ${t.deep}">${icon("mail", { color: t.deep })}</span></div>`
    : "";
  return phoneDoc(lang, `${header(copy, { compact: true })}${top}${bar}`);
}

export const landing = {
  "sd-lp1-fr": () => homeDesktop("fr"),
  "sd-lp1-ar": () => homeDesktop("ar"),
  "sd-lp2-fr": () => servicesDesktop("fr"),
  "sd-lp2-ar": () => servicesDesktop("ar"),
  "sd-lp1-fr-mobile": () => homePhone("fr"),
  "sd-lp1-ar-mobile": () => homePhone("ar"),
  "sd-lp2-fr-mobile": () => servicesPhone("fr"),
  "sd-lp2-ar-mobile": () => servicesPhone("ar"),
  "sd-lp2-fr-sticky": () => servicesPhone("fr", { sticky: true }),
};
