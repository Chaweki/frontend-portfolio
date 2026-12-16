// A back-office layout shared by the admin, ERP and clinic stand-ins:
// sidebar, top bar and a content area.
import { avatar, esc, icon, logo, sk } from "../kit.mjs";

export function palette(base) {
  return {
    radius: 14,
    ...base,
  };
}

/** A panel with an optional title row. */
export function panel(t, { title, action = "", body, pad = 20, style = "" }) {
  return `<div class="col" style="background:${t.panel};border:1px solid ${t.line};border-radius:${t.radius}px;padding:${pad}px;gap:16px;min-width:0;${style}">
${title ? `<div class="row" style="justify-content:space-between;gap:12px"><span style="font-size:15px;font-weight:600">${esc(title)}</span>${action}</div>` : ""}${body}</div>`;
}

/** A stat card: label, value and an optional sparkline or chip. */
export function stat(t, { label, value, extra = "" }) {
  return panel(t, {
    pad: 18,
    body: `<span style="font-size:13px;color:${t.muted}">${esc(label)}</span><span style="font-size:28px;font-weight:650;letter-spacing:-.02em">${esc(value)}</span>${extra}`,
    style: "gap:8px;flex:1",
  });
}

/** A table: header labels and rows of cells (HTML strings). */
export function table(t, { head, rows, widths, rowHeight = 52, headSize = 12 }) {
  const cols = widths.map((w) => (typeof w === "number" ? `${w}fr` : w)).join(" ");
  const cell = (content, i) => `<div style="min-width:0;overflow:hidden;display:flex;align-items:center;gap:10px;${i === head.length - 1 ? "justify-content:flex-end" : ""}">${content}</div>`;
  return `<div class="col">
<div style="display:grid;grid-template-columns:${cols};gap:16px;padding:0 16px 12px;font-size:${headSize}px;color:${t.muted};text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid ${t.line}">${head.map((h, i) => cell(esc(h), i)).join("")}</div>
${rows.map((row) => `<div style="display:grid;grid-template-columns:${cols};gap:16px;padding:0 16px;height:${rowHeight}px;font-size:14px;border-bottom:1px solid ${t.line}">${row.map(cell).join("")}</div>`).join("")}
</div>`;
}

/** A form field: label and a box with a value or a skeleton. */
export function field(t, { label, value, h = 42, wide = true, placeholder = false }) {
  return `<div class="col" style="gap:7px;${wide ? "flex:1" : ""}"><span style="font-size:12.5px;color:${t.muted};font-weight:500">${esc(label)}</span>
<div class="row" style="height:${h}px;padding:0 13px;border-radius:10px;border:1px solid ${t.line};background:${t.input ?? t.panel};font-size:14px;align-items:${h > 60 ? "flex-start;padding-top:12px" : "center"};color:${placeholder ? t.muted : "inherit"}">${value ?? sk("60%", { h: 7 })}</div></div>`;
}

export function toggle(t, on) {
  return `<span style="display:block;flex:none;width:38px;height:22px;border-radius:99px;background:${on ? t.accent : t.line};position:relative"><i style="position:absolute;top:3px;${on ? "right:3px" : "left:3px"};width:16px;height:16px;border-radius:99px;background:#fff;display:block;box-shadow:0 1px 2px rgba(0,0,0,.25)"></i></span>`;
}

/**
 * The application frame. `nav` items are [icon, label]; `active` is the
 * index of the current one.
 */
export function shell(t, { brand, nav, active = 0, title, subtitle = "", actions = "", content, user = "DM", sidebar = 232 }) {
  return `<div class="row" style="height:100%;align-items:stretch">
<aside class="col" style="width:${sidebar}px;flex:none;background:${t.side ?? t.panel};border-inline-end:1px solid ${t.line};padding:22px 14px;gap:4px">
<div style="padding:0 10px 22px">${logo(brand, { mark: t.accent, size: 15 })}</div>
${nav
  .map(
    ([name, label], i) => `<div class="row" style="gap:12px;padding:10px 12px;border-radius:10px;font-size:14px;${i === active ? `background:${t.activeBg};color:${t.activeFg ?? t.text};font-weight:600` : `color:${t.muted}`}">${icon(name, { size: 17 })}<span>${esc(label)}</span></div>`,
  )
  .join("")}
<span class="grow"></span>
<div class="row" style="gap:10px;padding:10px;border-top:1px solid ${t.line}">${avatar(user, { size: 30, hue: 240 })}<div class="col" style="gap:6px">${sk(80, { h: 7 })}${sk(56, { h: 6, o: 0.1 })}</div></div>
</aside>
<main class="col grow" style="min-width:0">
<header class="row" style="height:64px;padding:0 28px;gap:16px;border-bottom:1px solid ${t.line};background:${t.top ?? "transparent"}">
<div class="row" style="gap:10px;height:38px;padding:0 14px;border-radius:10px;background:${t.input ?? t.panel};border:1px solid ${t.line};width:320px;color:${t.muted};font-size:13px">${icon("search", { size: 16 })}${sk(120, { h: 7 })}</div>
<span class="grow"></span>${icon("bell", { size: 18, color: t.muted })}${avatar(user, { size: 30, hue: 240 })}
</header>
<div class="col grow" style="padding:26px 28px;gap:20px;min-height:0">
<div class="row" style="justify-content:space-between;gap:16px"><div class="col" style="gap:6px"><h1 style="font-size:24px;font-weight:650;letter-spacing:-.015em">${esc(title)}</h1>${subtitle ? `<span style="font-size:13.5px;color:${t.muted}">${esc(subtitle)}</span>` : ""}</div><div class="row" style="gap:10px">${actions}</div></div>
${content}
</div></main></div>`;
}
