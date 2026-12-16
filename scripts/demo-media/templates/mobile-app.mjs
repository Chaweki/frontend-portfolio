// Stand-ins for the mobile security app (Altrnativ Secure): sign-in with
// empty fields, the home screen with protection off, and a settings list.
import { btn, doc, icon, sk, statusBar } from "../kit.mjs";
import { toggle } from "./shell.mjs";

const t = { bg: "#0a1020", panel: "#121a2e", line: "rgba(232,238,252,.1)", text: "#e8eefc", muted: "rgba(232,238,252,.55)", accent: "#34d3a6", off: "#ff7a6b" };

function shieldMark(size, color) {
  return `<span style="display:grid;place-items:center;width:${size}px;height:${size}px;border-radius:${size * 0.3}px;background:linear-gradient(150deg,${color}33,${color}0d);border:1px solid ${color}55">${icon("shield", { size: size * 0.55, color, stroke: 1.6 })}</span>`;
}

function loginScreen() {
  return `${statusBar({ pad: "10px 20px 4px" })}
<div class="col" style="padding:34px 26px;gap:22px;align-items:center">${shieldMark(76, t.accent)}
<div class="col" style="gap:8px;align-items:center"><span style="font-size:24px;font-weight:700">Secure Demo</span><span style="font-size:13px;color:${t.muted}">Internal app · demonstration</span></div>
<div class="col" style="gap:12px;width:100%;margin-top:8px">${["Username", "Password"].map((l, i) => `<div class="col" style="gap:6px"><span style="font-size:12px;color:${t.muted}">${l}</span><div class="row" style="height:46px;border-radius:12px;background:${t.panel};border:1px solid ${t.line};padding:0 14px;gap:10px;color:${t.muted}">${icon(i ? "lock" : "users", { size: 16 })}</div></div>`).join("")}</div>
${btn("Sign in", { bg: t.accent, fg: "#06251c", radius: 12, pad: "14px", size: 15 }).replace("display:inline-flex", "display:flex;width:100%")}
<span style="font-size:12px;color:${t.muted}">Access for authorised personnel only</span></div>`;
}

function homeScreen() {
  return `${statusBar({ pad: "10px 20px 4px" })}
<div class="row" style="padding:8px 20px;justify-content:space-between">${icon("menu")}<span style="font-weight:650">Secure Demo</span>${icon("settings")}</div>
<div class="col" style="align-items:center;gap:20px;padding:40px 24px 24px">
<div style="position:relative;width:220px;height:220px;display:grid;place-items:center">
<span style="position:absolute;inset:0;border-radius:50%;border:2px dashed ${t.off}55"></span>
<span style="position:absolute;inset:22px;border-radius:50%;background:radial-gradient(circle, ${t.off}22, transparent 70%)"></span>
${icon("shield", { size: 96, color: t.off, stroke: 1.4 })}</div>
<div class="col" style="gap:6px;align-items:center"><span style="font-size:22px;font-weight:700;color:${t.off}">Not protected</span><span style="font-size:13px;color:${t.muted}">The secure tunnel is off</span></div>
${btn("Activate", { bg: t.accent, fg: "#06251c", radius: 999, pad: "15px 40px", size: 15 })}
<div class="row" style="width:100%;gap:12px;padding:14px;border-radius:14px;background:${t.panel};border:1px solid ${t.line};margin-top:10px">${icon("globe", { size: 20, color: t.muted })}<div class="col grow" style="gap:7px">${sk("55%", { h: 7, o: 0.3, color: t.text })}${sk("35%", { h: 6, o: 0.15, color: t.text })}</div>${icon("arrow", { size: 16, color: t.muted })}</div>
</div>`;
}

function settingsScreen() {
  const apps = [["#4f8cff", true], ["#ff9f43", false], ["#2ed573", true], ["#a55eea", false], ["#ff6b81", false]];
  return `${statusBar({ pad: "10px 18px 4px" })}
<div class="row" style="padding:10px 18px;gap:14px"><span style="transform:scaleX(-1)">${icon("arrow")}</span><span style="font-size:18px;font-weight:650">Settings</span></div>
<div class="col" style="padding:6px 18px;gap:10px">
<span style="font-size:12px;color:${t.accent};font-weight:600;margin-top:8px">General</span>
<div class="row" style="justify-content:space-between;padding:12px 0;border-bottom:1px solid ${t.line}"><div class="col" style="gap:5px"><span style="font-size:14.5px">Start on boot</span><span style="font-size:12px;color:${t.muted}">Connect when the device starts</span></div>${toggle({ ...t, line: "rgba(232,238,252,.2)" }, true)}</div>
<span style="font-size:12px;color:${t.accent};font-weight:600;margin-top:12px">Excluded apps</span>
${apps.map(([c, on]) => `<div class="row" style="gap:12px;padding:10px 0;border-bottom:1px solid ${t.line}"><span style="width:34px;height:34px;border-radius:9px;background:${c};flex:none"></span><div class="col grow" style="gap:6px">${sk("55%", { h: 7, o: 0.35, color: t.text })}${sk("30%", { h: 6, o: 0.15, color: t.text })}</div>${toggle({ ...t, line: "rgba(232,238,252,.2)" }, on)}</div>`).join("")}
</div>`;
}

const phone = (w, h, scale, screen) => doc({ w, h, scale, bg: t.bg, fg: t.text, body: screen });

function tile() {
  const frame = (screen, x, y, rotate) => `<div style="position:absolute;left:${x}px;top:${y}px;width:300px;height:620px;border-radius:40px;padding:10px;background:#1d2438;box-shadow:0 40px 80px rgba(0,0,0,.45);transform:rotate(${rotate}deg)"><div style="width:280px;height:600px;border-radius:31px;overflow:hidden;background:${t.bg};position:relative">${screen}</div></div>`;
  return doc({
    w: 1200,
    h: 750,
    bg: "#0d1426",
    fg: t.text,
    body: `<div style="position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 40%, rgba(52,211,166,.18), transparent 70%), linear-gradient(180deg,#121b33,#080d1a)"></div>
${frame(loginScreen(), 110, 90, -6)}${frame(homeScreen(), 450, 60, 0)}${frame(settingsScreen(), 790, 90, 6)}`,
  });
}

export const mobileApp = {
  "alt-login": () => phone(372, 712, 1, loginScreen()),
  "alt-home": () => phone(398, 765, 1, homeScreen()),
  "alt-settings": () => phone(720, 1450, 2, settingsScreen()),
  "alt-tile": tile,
};
