/* Contagem anônima de uso (sem dados pessoais): conta 1 por visita para cada calculadora usada e cada tipo de link clicado.
   Os números são lidos todo dia pelo GitHub Actions (seo/eventos.csv) e entram no relatório do Gerente. NÃO remover. */
(function(){
var d=new Date(),p=function(n){return(n<10?"0":"")+n},dia=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate());
function hit(k){var key=k+"-"+dia;try{if(sessionStorage.getItem("qe_"+key))return;sessionStorage.setItem("qe_"+key,"1");}catch(e){}
try{fetch("https://abacus.jasoncameron.dev/hit/quantoeupago-br/"+key,{mode:"cors",keepalive:true}).catch(function(){});}catch(e){}}
/* Anúncio do Meta (utm_source=meta). Campanha da Ton: m-visita1/2 = chegou, m-ton1/2 = clicou na Ton.
   Campanha do guia (utm_campaign começa com cnpj): n-visita1/2/3 = chegou, n-compra1/2/3 = clicou em comprar. O número é o fim do utm_content (op1, op2, op3). */
var ad="",cp="m";try{var q=new URLSearchParams(location.search);if(q.get("utm_source")==="meta"){cp=/^cnpj/.test(q.get("utm_campaign")||"")?"n":"m";ad=((q.get("utm_content")||"").match(/[123]$/)||["1"])[0];if(cp==="m"&&ad==="3")ad="1";sessionStorage.setItem("qe_ad",ad);sessionStorage.setItem("qe_cp",cp);hit(cp+"-visita"+ad);}else{ad=sessionStorage.getItem("qe_ad")||"";cp=sessionStorage.getItem("qe_cp")||"m";}}catch(e){}
var seg=(location.pathname.split("/")[1]||"").toLowerCase();
var PAG={"split-payment":"split","mei-2027":"mei2027","mei-passou-do-limite":"meilimite","quanto-cobrar-por-hora":"hora","relatorio-mensal-mei":"relmei","clt-pj":"tabela","reforma-sem-susto":"reforma","autonomo-2027":"cnpj"};
var SEC={"clt-mei":"cltpj","splitbox":"split","imposto":"imposto","super":"super"};
function calcKey(el){if(!seg||seg==="impostos"){if(!el.closest)return"outra";if(el.closest("#calc"))return"imposto";var b=el.closest("section");if(b&&b.querySelector("#super"))return"super";var s=el.closest("section[id]");return SEC[s&&s.id]||"outra";}return PAG[seg]||"outra";}
function noForm(el){var f=el.closest&&el.closest("form");return !(f&&(f.getAttribute("name")==="contador"||f.getAttribute("name")==="guia"));}
function onUse(e){var el=e.target;if(!el||!el.matches||!el.matches("input,select,textarea"))return;if(el.closest("footer")||!noForm(el))return;if(el.type==="hidden")return;hit("c-"+calcKey(el));}
document.addEventListener("input",onUse,true);document.addEventListener("change",onUse,true);
document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("a,button"):null;if(!t)return;
var id=t.id||"",h=(t.getAttribute("href")||"").toLowerCase(),cta=t.getAttribute("data-cta")||"";
var vq=t.getAttribute("data-vq");if(vq){hit("k-vende-"+vq);return;}
if(id==="pjshare"||id==="comp"||id==="gshare"||h.indexOf("wa.me")>-1||h.indexOf("whatsapp")>-1){hit("k-whatsapp");return;}
if(h.indexOf("contabilidadeti.com.br")>-1){hit("k-contabti");return;}
if(/\/\/(www\.)?ton\.com\.br/.test(h)){hit("k-ton");if(ad&&cp==="m")hit("m-ton"+ad);return;}
if(cta==="compra-cnpj"){hit("k-compra-cnpj");if(ad&&cp==="n")hit("n-compra"+ad);return;}
if(h.indexOf("hotmart")>-1){hit(seg==="reforma-sem-susto"?"k-compra-reforma":"k-produto");return;}
if(h.indexOf("/reforma-sem-susto/")>-1){if(seg!=="reforma-sem-susto")hit("k-reforma");return;}
if(cta==="guia"||(h.indexOf("/guia-split-payment/")>-1&&h.indexOf(".pdf")<0)){hit("k-guia");return;}
if(h.indexOf(".pdf")>-1){hit("k-pdf");return;}
if(cta||h==="#contador"||h.indexOf("/#contador")>-1||h.indexOf("#contador")>-1){hit("k-contador");return;}
if(/^https?:\/\//.test(h)&&h.indexOf("quantocobrarpj.com.br")<0){hit("k-externo");}},true);
document.addEventListener("submit",function(e){var n=e.target&&e.target.getAttribute&&e.target.getAttribute("name");if(n==="contador"||n==="guia")hit("f-"+n);},true);
})();
/* Menu no celular: se o item da página atual ficou cortado, rola o menu até ele (home e /impostos/ têm script próprio). */
(function(){function f(){var c=document.querySelector(".tabs div"),o=c&&c.querySelector("a.on:not(.rst)");if(!o)return;var x=o.getBoundingClientRect().right-c.getBoundingClientRect().right;if(x>0)c.scrollLeft+=x+12;}
f();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(f);})();
