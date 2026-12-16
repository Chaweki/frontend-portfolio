// Stand-ins for the clinic ERP design boards (VetERP): the day, a
// consultation with its invoice, sign-in and the phone views, in French and
// in Arabic (right to left). A fictional clinic with invented patients.
import { ARABIC, avatar, btn, chip, doc, esc, icon, sk, statusBar } from "../kit.mjs";
import { field, panel, shell } from "./shell.mjs";

const t = { bg: "#f3f6f4", panel: "#ffffff", side: "#ffffff", input: "#f7f9f8", line: "rgba(23,32,28,.09)", text: "#17201c", muted: "rgba(23,32,28,.55)", accent: "#2f7d5b", activeBg: "rgba(47,125,91,.1)", good: "#2f7d5b", warn: "#c27c0e", info: "#3a6fd8", radius: 14 };

const COPY = {
  fr: {
    nav: [["calendar", "Aujourd’hui"], ["grid", "Agenda"], ["paw", "Patients"], ["file", "Consultations"], ["chart", "Factures"], ["box", "Stock"], ["settings", "Réglages"]],
    title: "Aujourd’hui",
    subtitle: "Clinique de démonstration · données fictives",
    stats: [["Rendez-vous", "14"], ["En salle", "2"], ["À facturer", "3"]],
    queue: "En attente",
    reasons: ["Vaccin", "Contrôle", "Boiterie", "Bilan", "Dermatologie", "Suivi"],
    status: [["Terminé", "good"], ["En salle", "info"], ["En attente", "warn"], ["Prévu", "muted"]],
    action: "Nouvelle consultation",
    agenda: "Agenda",
  },
  ar: {
    nav: [["calendar", "اليوم"], ["grid", "المواعيد"], ["paw", "المرضى"], ["file", "الفحوصات"], ["chart", "الفواتير"], ["box", "المخزون"], ["settings", "الإعدادات"]],
    title: "اليوم",
    subtitle: "عيادة تجريبية · بيانات وهمية",
    stats: [["المواعيد", "14"], ["في القاعة", "2"], ["للفوترة", "3"]],
    queue: "في الانتظار",
    reasons: ["تطعيم", "مراقبة", "عرج", "فحص", "جلدية", "متابعة"],
    status: [["انتهى", "good"], ["في القاعة", "info"], ["في الانتظار", "warn"], ["مبرمج", "muted"]],
    action: "فحص جديد",
    agenda: "المواعيد",
  },
};

const tone = (key) => ({ good: t.good, info: t.info, warn: t.warn, muted: "#7d8a84" })[key];
const pet = (i, size = 36) => avatar(["Ri", "Mo", "Lu", "Pi", "Na", "Zo"][i % 6], { size, hue: [150, 30, 200, 340, 260, 90][i % 6], sat: 35, light: 60 });

function appointment(copy, i, { compact = false } = {}) {
  const [label, key] = copy.status[Math.min(i, 3)];
  const color = tone(key);
  const time = `${String(8 + i).padStart(2, "0")}:${i % 2 ? "30" : "00"}`;
  return `<div class="row" style="gap:${compact ? 12 : 16}px;padding:${compact ? "12px" : "14px 16px"};border-radius:12px;border:1px solid ${t.line};background:${t.panel}">
<span style="font-size:13px;font-weight:600;width:44px;flex:none;color:${t.muted};direction:ltr">${time}</span>
${pet(i, compact ? 32 : 36)}
<div class="col grow" style="gap:7px">${sk(compact ? "60%" : 140, { h: 8, o: 0.35 })}${sk(compact ? "40%" : 100, { h: 6, o: 0.12 })}</div>
${compact ? "" : chip(copy.reasons[i % copy.reasons.length], { size: 12 })}
${chip(label, { bg: `${color}1f`, fg: color, size: 12 })}
</div>`;
}

function today(lang) {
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
    body: shell(t, {
      brand: rtl ? "عيادة تجريبية" : "Clinique démo",
      nav: copy.nav,
      active: 0,
      title: copy.title,
      subtitle: copy.subtitle,
      actions: btn(copy.action, { bg: t.accent, fg: "#fff", size: 13, pad: "10px 16px", radius: 10 }),
      content: `<div class="row" style="gap:16px">${copy.stats.map(([l, v], i) => panel(t, { pad: 18, style: "flex:1;gap:8px", body: `<span style="font-size:13px;color:${t.muted}">${l}</span><span class="row" style="gap:10px;font-size:28px;font-weight:650">${v}<i style="width:8px;height:8px;border-radius:9px;display:block;background:${[t.accent, t.info, t.warn][i]}"></i></span>` })).join("")}</div>
<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
<div class="col" style="flex:1.6;gap:10px">${[0, 1, 2, 3, 4, 5].map((i) => appointment(copy, i)).join("")}</div>
${panel(t, { title: copy.queue, body: [2, 4].map((i) => `<div class="row" style="gap:12px">${pet(i)}<div class="col grow" style="gap:7px">${sk("70%", { h: 8, o: 0.3 })}${sk("45%", { h: 6, o: 0.12 })}</div></div>`).join("") + `<div style="border-top:1px solid ${t.line};padding-top:14px;display:grid;grid-template-columns:repeat(7,1fr);gap:6px;font-size:12px;text-align:center;color:${t.muted};direction:ltr">${Array.from({ length: 28 }, (_, d) => `<span style="padding:6px 0;border-radius:8px;${d === 15 ? `background:${t.accent};color:#fff;font-weight:600` : ""}">${d + 1}</span>`).join("")}</div>`, style: "flex:1" })}
</div>`,
    }),
  });
}

function consultation() {
  const copy = COPY.fr;
  const sections = ["Motif", "Examen clinique", "Diagnostic", "Traitement"];
  const lines = [["Consultation", "45,00 €"], ["Vaccin (démo)", "38,00 €"], ["Antiparasitaire (démo)", "21,50 €"]];
  return doc({
    w: 1280,
    h: 900,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: shell(t, {
      brand: "Clinique démo",
      nav: copy.nav,
      active: 3,
      title: "Consultation",
      subtitle: "Patient fictif · design, pas un logiciel publié",
      sidebar: 210,
      actions: btn("Valider et facturer", { bg: t.accent, fg: "#fff", size: 13, pad: "10px 16px", radius: 10 }),
      content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Notes cliniques", action: `<span class="row" style="gap:10px">${pet(0, 30)}${sk(90, { h: 7, o: 0.3 })}</span>`, body: sections.map((s, i) => `<div class="col" style="gap:9px"><span style="font-size:12.5px;color:${t.muted};font-weight:600">${s}</span><div class="col" style="gap:8px;padding:12px;border-radius:10px;background:${t.input};border:1px solid ${t.line}">${sk(`${88 - i * 6}%`, { h: 7 })}${sk(`${70 - i * 4}%`, { h: 7 })}${i % 2 ? "" : sk("52%", { h: 7 })}</div></div>`).join(""), style: "flex:1.5" })}
${panel(t, { title: "Facture", action: chip("Brouillon", { bg: `${t.warn}1f`, fg: t.warn, size: 12 }), body: `${lines.map(([l, v]) => `<div class="row" style="justify-content:space-between;font-size:14px;padding-bottom:12px;border-bottom:1px solid ${t.line}"><span>${esc(l)}</span><span style="font-weight:600">${v}</span></div>`).join("")}<div class="row" style="justify-content:space-between;font-size:16px;font-weight:700;margin-top:4px"><span>Total</span><span>104,50 €</span></div>${field(t, { label: "Paiement", value: "Carte" })}`, style: "flex:1" })}
</div>`,
    }),
  });
}

function login() {
  const paws = Array.from({ length: 14 }, (_, i) => `<span style="position:absolute;left:${(i * 137) % 560}px;top:${(i * 211) % 860}px;opacity:.12;transform:rotate(${(i * 40) % 360}deg)">${icon("paw", { size: 44 + (i % 3) * 14, color: "#fff" })}</span>`).join("");
  return doc({
    w: 1440,
    h: 900,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `<div class="row" style="height:100%;align-items:stretch">
<div class="col" style="width:600px;position:relative;overflow:hidden;background:linear-gradient(160deg,#3d9a70,#1f5c43);color:#fff;padding:56px;justify-content:space-between">${paws}
<span class="row" style="gap:10px;font-size:18px;font-weight:700;position:relative">${icon("paw", { size: 26, color: "#fff" })}Clinique démo</span>
<div class="col" style="gap:14px;position:relative"><span style="font-size:40px;font-weight:650;line-height:1.1">La journée de la clinique, sur un seul écran.</span>${sk(320, { h: 8, color: "#fff", o: 0.35 })}${sk(240, { h: 8, color: "#fff", o: 0.35 })}</div>
<span style="font-size:13px;opacity:.75;position:relative">Design · données fictives</span></div>
<div class="grow" style="display:grid;place-items:center"><div class="col" style="width:400px;gap:18px">
<h1 style="font-size:30px;font-weight:650">Connexion</h1><span style="font-size:14px;color:${t.muted}">Accès réservé à l’équipe de la clinique.</span>
${field(t, { label: "Adresse e-mail", value: "equipe@example.com", placeholder: true, wide: false })}
${field(t, { label: "Mot de passe", value: "••••••••••", placeholder: true, wide: false })}
<div class="row" style="justify-content:space-between;font-size:13px"><span class="row" style="gap:8px"><i style="width:16px;height:16px;border-radius:4px;border:1.5px solid ${t.line};display:block"></i>Rester connecté</span><span style="color:${t.accent}">Mot de passe oublié ?</span></div>
${btn("Se connecter", { bg: t.accent, fg: "#fff", radius: 10, pad: "14px 20px" })}
</div></div></div>`,
  });
}

function phoneToday() {
  const copy = COPY.fr;
  return doc({
    w: 780,
    h: 1688,
    scale: 2,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `${statusBar()}
<div class="row" style="padding:10px 18px;justify-content:space-between">${icon("menu")}<span style="font-weight:650">${copy.title}</span>${avatar("DM", { size: 28, hue: 150, sat: 30 })}</div>
<div class="row" style="gap:8px;padding:8px 16px">${copy.stats.map(([l, v]) => `<div class="col" style="flex:1;background:${t.panel};border:1px solid ${t.line};border-radius:12px;padding:10px;gap:4px"><span style="font-size:11px;color:${t.muted}">${l}</span><span style="font-size:20px;font-weight:650">${v}</span></div>`).join("")}</div>
<div class="col" style="gap:8px;padding:8px 16px">${[0, 1, 2, 3, 4, 5].map((i) => appointment(copy, i, { compact: true })).join("")}</div>
<div style="position:absolute;left:16px;right:16px;bottom:24px">${btn(copy.action, { bg: t.accent, fg: "#fff", radius: 12, pad: "14px", size: 14 }).replace("display:inline-flex", "display:flex")}</div>`,
  });
}

function phoneAgenda() {
  const copy = COPY.ar;
  const slots = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
  const booked = { 0: 0, 1: 1, 3: 2, 5: 3, 6: 4, 8: 5 };
  return doc({
    w: 780,
    h: 1688,
    scale: 2,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    dir: "rtl",
    lang: "ar",
    font: ARABIC,
    body: `${statusBar()}
<div class="row" style="padding:10px 18px;justify-content:space-between">${icon("menu")}<span style="font-weight:650">${copy.agenda}</span>${icon("plus")}</div>
<div class="row" style="gap:6px;padding:6px 14px 12px;direction:ltr;justify-content:center">${[12, 13, 14, 15, 16, 17, 18].map((d, i) => `<span class="col" style="width:40px;padding:8px 0;border-radius:12px;align-items:center;gap:3px;font-size:12px;${i === 3 ? `background:${t.accent};color:#fff` : `background:${t.panel};border:1px solid ${t.line}`}"><b style="font-size:15px">${d}</b></span>`).join("")}</div>
<div class="col" style="padding:0 14px;gap:0">${slots
      .map((s, i) => {
        const appt = booked[i];
        return `<div class="row" style="gap:10px;min-height:72px;border-top:1px solid ${t.line};align-items:flex-start;padding-top:8px"><span style="font-size:12px;color:${t.muted};width:42px;flex:none;direction:ltr">${s}</span>${
          appt === undefined
            ? ""
            : `<div class="row grow" style="gap:10px;padding:10px;border-radius:12px;background:${[t.accent, t.info, t.warn][appt % 3]}14;border-inline-start:3px solid ${[t.accent, t.info, t.warn][appt % 3]}">${pet(appt, 30)}<div class="col grow" style="gap:6px">${sk("70%", { h: 7, o: 0.3 })}<span style="font-size:11.5px;color:${t.muted}">${copy.reasons[appt]}</span></div></div>`
        }</div>`;
      })
      .join("")}</div>`,
  });
}

export const clinic = {
  "vet-today-fr": () => today("fr"),
  "vet-today-ar": () => today("ar"),
  "vet-consultation": consultation,
  "vet-login": login,
  "vet-today-mobile": phoneToday,
  "vet-agenda-ar-mobile": phoneAgenda,
};
