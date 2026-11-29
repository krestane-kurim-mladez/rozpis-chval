/* Widget "Chvály tento týden" – Křesťané Kuřim mládež
   Vložení na jakoukoli stránku:
     <div id="chvaly-tyden"></div>
     <script src="rozpis/widget.js"></script>
   Čte data z rozpis-data.js a zpevnik-data.js ve stejné složce. */
(function () {
  var me = document.currentScript;
  var host = document.getElementById((me && me.dataset.target) || "chvaly-tyden");
  if (!host || !me) return;
  var base = me.src.replace(/[^\/]*$/, "");
  var root = host.attachShadow({ mode: "open" });
  var MON = ["ledna","února","března","dubna","května","června","července","srpna","září","října","listopadu","prosince"];

  root.innerHTML = "<style>" +
    ":host{display:block}" +
    ".box{font:16px/1.5 system-ui,-apple-system,\"Segoe UI\",sans-serif;color:#f6eee6;background:#271c33;border:1px solid #42334f;border-radius:16px;padding:18px;max-width:640px}" +
    ".eyebrow{display:inline-block;font-size:12px;font-weight:700;color:#2a1a10;background:#ffb061;border-radius:999px;padding:2px 12px;margin-bottom:10px}" +
    ".lbl{font-size:13px;color:#b5a6bd}" +
    ".leader{font-size:24px;font-weight:800;line-height:1.2;margin:0 0 14px}" +
    ".muted{color:#b5a6bd}" +
    "details{border-top:1px solid #42334f}" +
    "summary{cursor:pointer;list-style:none;padding:11px 2px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-weight:600}" +
    "summary::-webkit-details-marker{display:none}" +
    "summary:after{content:\"▾\";color:#ffb061;margin-left:auto;padding-left:8px;transition:transform .15s}" +
    "details[open] summary:after{transform:rotate(180deg)}" +
    "summary small{display:block;font-weight:400;font-size:13px;color:#b5a6bd}" +
    ".k{font-size:13px;color:#ffb061;white-space:nowrap;font-weight:600}" +
    ".lyr{padding:2px 2px 14px;font-size:15px}" +
    ".lyr div{white-space:pre-wrap}" +
    ".sec{margin-top:12px;font-size:12px;font-weight:700;color:#ffb061;text-transform:uppercase}" +
    ".ch{font:700 13px ui-monospace,Menlo,monospace;color:#ffb061}" +
    ".note{margin-top:10px;font-size:14px;color:#b5a6bd;border-top:1px dashed #42334f;padding-top:10px}" +
    "a{color:#ffb061}" +
    ".more{display:block;margin-top:14px;font-size:14px}" +
    "</style><div class=\"box\" id=\"b\">Načítám rozpis…</div>";
  var box = root.getElementById("b");

  function load(f) {
    return new Promise(function (ok, no) {
      var s = document.createElement("script");
      s.src = base + f + "?t=" + Date.now();
      s.onload = ok; s.onerror = no;
      document.head.appendChild(s);
    });
  }
  function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function isChords(l) {
    var t = l.trim().replace(/[|()\/\-….0-9xX:]/g, " ").trim();
    if (!t) return false;
    var k = t.split(/\s+/), re = /^[A-H][#b]?(m|mi|min|maj|dim|aug|sus|add)?[0-9]*$/;
    return k.filter(function (x) { return re.test(x); }).length / k.length >= 0.6;
  }
  function lyrics(s) {
    if (!s.content) return "<div class=\"muted\">Text zatím není vložený.</div>";
    return s.content.split("\n").map(function (l) {
      var t = l.trim();
      if (/^\[.*\]$/.test(t)) return "<div class=\"sec\">" + esc(t.slice(1, -1)) + "</div>";
      if (s.key && isChords(l)) return "<div class=\"ch\">" + esc(l) + "</div>";
      return "<div>" + (esc(l) || "&nbsp;") + "</div>";
    }).join("");
  }

  function render() {
    var d = new Date(); d = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
    var iso = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    var e = (window.ROZPIS_DATA || {})[iso] || {};
    var all = window.ZPEVNIK_DATA || [];
    var songs = (e.songs || []).map(function (id) { return all.find(function (x) { return Number(x.id) === Number(id); }); }).filter(Boolean);

    var h = "<span class=\"eyebrow\">Tento týden · pá " + d.getDate() + ". " + MON[d.getMonth()] + "</span>";
    h += e.leader
      ? "<div class=\"lbl\">Chvály vede</div><p class=\"leader\">" + esc(e.leader) + "</p>"
      : "<p class=\"leader muted\" style=\"font-size:18px;font-weight:500\">Vedoucí chval zatím není určen</p>";
    if (songs.length) {
      h += "<div class=\"lbl\" style=\"margin-bottom:4px\">Písně</div>";
      h += songs.map(function (s) {
        var sub = s.subtitle || s.sub || "";
        var key = s.key ? s.key + (s.capo ? " · " + s.capo : "") : "";
        return "<details><summary><span><a href=\"" + esc(base) + "zpevnik.html#" + encodeURIComponent(s.id) + "\" onclick=\"event.stopPropagation()\" style=\"text-decoration:none;border-bottom:1px solid #42334f\">" + esc(s.title) + "</a>" + (sub ? "<small>" + esc(sub) + "</small>" : "") +
          "</span><span class=\"k\">" + esc(key) + "</span></summary><div class=\"lyr\">" + lyrics(s) + "</div></details>";
      }).join("");
    } else {
      h += "<div class=\"muted\">Písně zatím nejsou vybrané.</div>";
    }
    if (e.note) h += "<div class=\"note\">" + esc(e.note) + "</div>";
    h += "<a class=\"more\" href=\"" + base + "\">Celý rozpis →</a>";
    box.innerHTML = h;
  }

  Promise.all([load("rozpis-data.js"), load("zpevnik-data.js")]).then(render)
    .catch(function () { box.textContent = "Rozpis se nepodařilo načíst."; });
})();
