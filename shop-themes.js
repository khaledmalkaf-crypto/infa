/* Partner store looks: the same presets for the store page (customers) and the partner portal (partner and admin).
   A theme is { preset, bg, accent, image }; colours are checked here again, so nothing odd from the database reaches the page. */
(function () {
  var P = {
    "default": null,
    white:  { name: "أبيض",   en: "White",  bg: "#f6f6f4", onbg: "#14161c", card: "#ffffff", ink: "#14161c", mute: "#5f6573", line: "#e4e4e0", accent: "#2563eb" },
    dark:   { name: "أسود",   en: "Black",  bg: "#0b0b0e", onbg: "#f4f4f5", card: "#17171c", ink: "#f4f4f5", mute: "#a1a1aa", line: "#2a2a31", accent: "#f5b301" },
    wood:   { name: "خشبي",   en: "Wood",   bg: "#5b3d27", onbg: "#fff6ea", card: "#fbf3e8", ink: "#2b1c10", mute: "#7a6350", line: "#e6d5bf", accent: "#b7791f",
              pattern: "repeating-linear-gradient(92deg,rgba(255,255,255,.035) 0 2px,transparent 2px 9px),repeating-linear-gradient(88deg,rgba(0,0,0,.06) 0 1px,transparent 1px 23px)" },
    nature: { name: "طبيعة",  en: "Nature", bg: "#e6efe1", onbg: "#1e3523", card: "#ffffff", ink: "#1d2b20", mute: "#56705c", line: "#cfdec9", accent: "#2f855a" },
    sand:   { name: "رملي",   en: "Sand",   bg: "#f3e8d5", onbg: "#4a3624", card: "#fffaf2", ink: "#3a2a1b", mute: "#7d6852", line: "#e7d7bd", accent: "#c2783a" },
    rose:   { name: "وردي",   en: "Rose",   bg: "#fbecef", onbg: "#5a2432", card: "#ffffff", ink: "#3a1f27", mute: "#8a5f6a", line: "#f1d3da", accent: "#d6456e" },
    ocean:  { name: "بحري",   en: "Ocean",  bg: "#0f3b57", onbg: "#eaf6ff", card: "#f4fbff", ink: "#0d2a3d", mute: "#4c6b7f", line: "#cfe3ef", accent: "#1ea0d8" },
    custom: { name: "ألوان من اختيارك", en: "Your colours" }
  };
  var HEX = /^#[0-9a-f]{6}$/i;
  function lum(h) { var n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function mix(a, b, t) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = [16, 8, 0].map(function (s) { return Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t); });
    return "#" + o.map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join(""); }
  // the colours to use for a saved theme (null = the site's own look)
  function palette(t) {
    t = t || {};
    if (t.preset === "custom" && HEX.test(t.bg || "")) {
      var bg = t.bg.toLowerCase(), darkBg = lum(bg) < .2, acc = HEX.test(t.accent || "") ? t.accent.toLowerCase() : (darkBg ? "#f5b301" : "#2563eb");
      var card = darkBg ? mix(bg, "#ffffff", .08) : "#ffffff", ink = darkBg ? "#f4f4f5" : "#14161c";
      return { bg: bg, onbg: darkBg ? "#f4f4f5" : "#14161c", card: card, ink: ink, mute: darkBg ? "#a1a1aa" : "#5f6573", line: mix(card, ink, .14), accent: acc };
    }
    var p = P[t.preset]; if (!p || !p.bg) return null;
    var out = {}; for (var k in p) out[k] = p[k];
    if (HEX.test(t.accent || "")) out.accent = t.accent.toLowerCase();
    return out;
  }
  function imageUrl(cfg, path) {
    if (!path || !cfg || !cfg.url || !/^[0-9a-f-]{36}\/theme\/[A-Za-z0-9._-]+$/.test(path)) return "";
    return cfg.url + "/storage/v1/object/public/partner-logos/" + path;
  }
  // put the look on an element (the store page wrapper, or the portal preview)
  function apply(el, t, cfg) {
    var p = palette(t), img = "";  // colours only: background photos are switched off (Dec 2026)
    el.classList.toggle("is-themed", !!(p || img));
    if (!p && !img) { el.removeAttribute("style"); return; }
    p = p || { bg: "", onbg: "", card: "", ink: "", mute: "", line: "", accent: "" };
    var s = el.style;
    [["--shop-bg", p.bg], ["--shop-onbg", p.onbg], ["--card", p.card], ["--ink", p.ink], ["--ink-2", p.ink], ["--mute", p.mute], ["--line", p.line],
     ["--amber", p.accent], ["--amber-soft", p.accent ? p.accent + "22" : ""], ["--paper", p.bg]].forEach(function (x) { if (x[1]) s.setProperty(x[0], x[1]); else s.removeProperty(x[0]); });
    var layers = [];
    if (img) layers.push("linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,.15) 260px," + (p.bg || "#0b0b0e") + " 520px)", 'url("' + img + '") top center/cover no-repeat');
    if (p.pattern) layers.push(p.pattern);
    s.background = layers.length ? layers.join(",") + (p.bg ? "," + p.bg : "") : (p.bg || "");
    el.classList.toggle("has-image", !!img);
  }
  window.INFA_SHOP = { presets: P, palette: palette, apply: apply, imageUrl: imageUrl };
})();
