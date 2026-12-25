/* Aviso de cookies (LGPD) — opções desmarcadas por padrão.
   Escolha salva em localStorage "qep_consent": "none" | "stats" | "ads" | "stats,ads".
   O <head> de cada página já começa com tudo negado (Consent Mode do Google). */
(function () {
  var KEY = "qep_consent";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(v) {
    var s = v.indexOf("stats") > -1, a = v.indexOf("ads") > -1;
    if (window.gtag) {
      gtag("consent", "update", {
        analytics_storage: s ? "granted" : "denied",
        ad_storage: a ? "granted" : "denied",
        ad_user_data: a ? "granted" : "denied",
        ad_personalization: a ? "granted" : "denied"
      });
    }
    /* Pixel da Meta: só nas páginas que definem window.QEP_PIXEL e só depois do aceite dos cookies de anúncios */
    if (a && window.QEP_PIXEL && !window.fbq) {
      !function(f,b,e,v,n,t,c){n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;c=b.getElementsByTagName(e)[0];c.parentNode.insertBefore(t,c)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", window.QEP_PIXEL); fbq("track", "PageView"); fbq("track", "ViewContent", { content_name: "Guia CNPJ Tecnico Sem Susto", value: 27.9, currency: "BRL" });
    }
    if (window.clarity) {
      try { clarity("consentv2", { ad_Storage: a ? "granted" : "denied", analytics_Storage: s ? "granted" : "denied" }); } catch (e) {}
    }
  }
  var css = ".qep-ck{position:fixed;left:10px;right:10px;bottom:10px;z-index:50;background:#fff;color:#10241b;border-radius:14px;padding:10px 12px;box-shadow:0 10px 40px -10px rgba(0,0,0,.45);font:400 14px/1.4 system-ui,sans-serif;max-width:560px;margin:0 auto}" +
    ".qep-ck p{margin:0 0 8px}.qep-ck a{color:#07603a}.qep-ck .b{display:flex;gap:6px}.qep-ck .b button{flex:1 1 0;padding:0 6px}" +
    ".qep-ck button{min-height:44px;border-radius:999px;border:1px solid #cfd8d1;background:#fff;color:#10241b;font:600 14px system-ui,sans-serif;padding:0 14px;cursor:pointer}" +
    ".qep-ck button.ok{background:#35d07f;border-color:#35d07f;color:#072a1d}" +
    ".qep-ck label{display:flex;gap:8px;align-items:center;min-height:36px}.qep-ck .g{display:none;margin:4px 0 8px}.qep-ck.open .g{display:block}";
  function show() {
    if (document.querySelector(".qep-ck")) return;
    if (!document.getElementById("qep-ck-css")) {
      var st = document.createElement("style"); st.id = "qep-ck-css"; st.textContent = css; document.head.appendChild(st);
    }
    var cur = get() || "";
    var d = document.createElement("div");
    d.className = "qep-ck"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Cookies");
    d.innerHTML = '<p>Usamos cookies para estatísticas e anúncios. <a href="/privacidade/">Privacidade</a></p>' +
      '<div class="g"><label><input type="checkbox" id="qep-s"' + (cur.indexOf("stats") > -1 ? " checked" : "") + '> Estatísticas de visitas</label>' +
      '<label><input type="checkbox" id="qep-a"' + (cur.indexOf("ads") > -1 ? " checked" : "") + '> Anúncios personalizados</label></div>' +
      '<div class="b"><button class="ok" data-v="stats,ads">Aceitar</button><button data-v="none">Só essenciais</button><button data-v="manage">Opções</button></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (!v) return;
      if (v === "manage") {
        if (!d.classList.contains("open")) { d.classList.add("open"); e.target.textContent = "Salvar"; return; }
        var p = [];
        if (d.querySelector("#qep-s").checked) p.push("stats");
        if (d.querySelector("#qep-a").checked) p.push("ads");
        v = p.length ? p.join(",") : "none";
      }
      set(v); apply(v); d.parentNode.removeChild(d);
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest('[data-cookies="abrir"]');
    if (t) { e.preventDefault(); show(); }
  });
  var v = get();
  if (v) apply(v); else { apply("none"); show(); }
})();
