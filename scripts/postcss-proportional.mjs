/**
 * Proportional sizing (Michael, 9.12.2026: "the relations and sizes on every page stay accurate no matter what the
 * resolution"). Every px length in the site's CSS becomes calc(N * var(--px)). --px is 1px on the reference screen
 * of each layout and scales with the width (see the --px block in src/styles/global.css):
 *   desktop  >= 1024px  reference 1440   tablet 768-1023  reference 820   phone <= 767  reference 390
 * So within a layout every element keeps the same size relative to the screen and to every other element.
 * Kept as they are: hairlines (borders, outlines and underlines of 2px or less), media query conditions, @font-face,
 * custom properties named --px*. Font sizes keep a reading floor of min(their size, 13px).
 */
const PX = /(-?\d*\.?\d+)px\b/g;
const HAIRLINE = /^(border|outline|text-decoration|text-underline|column-rule|stroke)/;

function scale(value, prop) {
  return value.replace(PX, (whole, n) => {
    const v = Number(n);
    if (v === 0) return '0px';
    if (Math.abs(v) <= 2 && HAIRLINE.test(prop)) return whole;
    if (Math.abs(v) <= 1) return whole;
    return `calc(${v} * var(--px))`;
  });
}

export default function proportional() {
  return {
    postcssPlugin: 'alosnat-proportional',
    Declaration(decl) {
      if (decl.__proportional || !decl.value.includes('px')) return;
      if (decl.prop.startsWith('--px')) return;
      for (let p = decl.parent; p; p = p.parent) if (p.type === 'atrule' && p.name === 'font-face') return;
      const before = decl.value;
      let after = scale(before, decl.prop);
      if (after === before) return;
      if (decl.prop === 'font-size') {
        const first = before.match(PX);
        const floor = first ? Math.min(13, Math.abs(parseFloat(first[0]))) : 13;
        after = `max(${floor}px, ${after})`;
      }
      decl.value = after;
      decl.__proportional = true;
    },
  };
}
proportional.postcss = true;
