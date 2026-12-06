/*!
 * "Made by blanke.lol" badge
 *
 * Usage, the badge appears where the script tag is:
 *   <script src="https://blanke.lol/badge/badge.js" defer></script>
 *
 * Or put it somewhere else on the page:
 *   <div data-blanke-badge></div>
 *   <script src="https://blanke.lol/badge/badge.js" defer></script>
 *
 * Options (on the script tag or the div):
 *   data-theme="auto" | "dark" | "light"   default: auto (follows the visitor's system)
 */
(function () {
  var script = document.currentScript
  var origin = "https://blanke.lol"
  try {
    if (script && script.src) origin = new URL(script.src).origin
  } catch (e) {}

  var themes = {
    dark: { bg: "#0a0a0a", hover: "#171717", border: "#2a2a2a", borderHover: "#3a3a3a", muted: "#a1a1a1", strong: "#fafafa" },
    light: { bg: "#ffffff", hover: "#f5f5f5", border: "#e5e5e5", borderHover: "#d4d4d4", muted: "#737373", strong: "#0a0a0a" },
  }

  function vars(t) {
    return (
      "--bg:" + t.bg + ";--bg-hover:" + t.hover + ";--border:" + t.border +
      ";--border-hover:" + t.borderHover + ";--muted:" + t.muted + ";--strong:" + t.strong + ";"
    )
  }

  function css(theme) {
    var base =
      ":host{display:inline-block;line-height:0}" +
      "a{display:inline-flex;align-items:center;gap:10px;box-sizing:border-box;height:40px;padding:0 18px 0 8px;" +
      "border-radius:999px;border:1px solid var(--border);background:var(--bg);text-decoration:none;" +
      "font:500 15px/1 Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
      "letter-spacing:-0.005em;-webkit-font-smoothing:antialiased;white-space:nowrap;" +
      "transition:background-color .15s ease,border-color .15s ease}" +
      "a:hover{background:var(--bg-hover);border-color:var(--border-hover)}" +
      "a:focus-visible{outline:2px solid var(--strong);outline-offset:2px}" +
      "img{width:26px;height:26px;border-radius:8px;object-fit:cover;flex:none}" +
      ".m{color:var(--muted)}.s{color:var(--strong);font-weight:600}"
    if (theme === "dark" || theme === "light") return ":host{" + vars(themes[theme]) + "}" + base
    return (
      ":host{" + vars(themes.light) + "}" +
      "@media (prefers-color-scheme: dark){:host{" + vars(themes.dark) + "}}" +
      base
    )
  }

  function render(host, theme) {
    if (host.shadowRoot) return
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host
    var ref = ""
    try {
      if (location.hostname) ref = "?ref=" + encodeURIComponent(location.hostname)
    } catch (e) {}
    root.innerHTML =
      "<style>" + css(theme) + "</style>" +
      '<a href="https://blanke.lol/' + ref + '" target="_blank" rel="noopener" aria-label="Made by blanke.lol">' +
      '<img src="' + origin + '/badge/avatar.jpg" alt="" width="26" height="26">' +
      '<span><span class="m">Made by</span> <span class="s">blanke.lol</span></span>' +
      "</a>"
  }

  var defaultTheme = (script && script.getAttribute("data-theme")) || "auto"
  var targets = document.querySelectorAll("[data-blanke-badge]")

  if (targets.length) {
    for (var i = 0; i < targets.length; i++) {
      render(targets[i], targets[i].getAttribute("data-theme") || defaultTheme)
    }
  } else if (script && script.parentNode) {
    var host = document.createElement("blanke-badge")
    script.parentNode.insertBefore(host, script.nextSibling)
    render(host, defaultTheme)
  }
})()
