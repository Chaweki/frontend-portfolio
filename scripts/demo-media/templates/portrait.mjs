// The About section's image: an abstract illustration in place of the
// owner's portrait, which this showcase does not include.
import { SERIF, doc } from "../kit.mjs";

function abstractPortrait() {
  const arcs = [0, 1, 2, 3, 4, 5]
    .map((i) => `<circle cx="450" cy="560" r="${170 + i * 70}" fill="none" stroke="${i % 2 ? "#e7b46a" : "#f4f4f2"}" stroke-opacity="${0.22 - i * 0.025}" stroke-width="${i % 2 ? 1.5 : 1}"/>`)
    .join("");
  return doc({
    w: 900,
    h: 1500,
    bg: "#0c0c0e",
    fg: "#f4f4f2",
    body: `<div style="position:absolute;inset:0;background:radial-gradient(70% 45% at 50% 37%, #2a2620, #0c0c0e 75%)"></div>
<svg width="900" height="1500" viewBox="0 0 900 1500" style="position:absolute;inset:0">${arcs}
<path d="M120 1500 C 180 1120, 720 1120, 780 1500" fill="#16161a" stroke="#e7b46a" stroke-opacity=".25"/></svg>
<span style="position:absolute;left:0;right:0;top:420px;text-align:center;font-family:${SERIF};font-size:300px;line-height:1;color:#f4f4f2;opacity:.92;letter-spacing:-.04em">AC</span>`,
  });
}

export const portrait = { portrait: abstractPortrait };
