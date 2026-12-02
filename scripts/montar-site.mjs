// Monta o site estático publicado na Hostinger (pizzaerenda.com.br), depois do `npm run build`:
// página inicial já renderizada + arquivos do build + vídeos e imagens guardados no Lovable.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SAIDA = "site";
const LOVABLE = "https://screenshot-to-pixel-perfect-0806.lovable.app";
const PIXEL = `<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2318277005407652');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=2318277005407652&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
<script>
// Clique no botão de compra (Kiwify) avisa o Pixel antes de sair da página.
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a[href*="pay.kiwify.com.br"]');
  if (!link || !window.fbq) return;
  fbq('track', 'InitiateCheckout');
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || link.target === '_blank') return;
  e.preventDefault();
  setTimeout(function () { location.href = link.href; }, 300); // tempo para o evento sair
});
</script>`;

rmSync(SAIDA, { recursive: true, force: true });
cpSync(".output/public", SAIDA, { recursive: true });
rmSync(`${SAIDA}/_headers`, { force: true }); // só serve para Cloudflare

const { default: servidor } = await import("../.output/server/index.mjs");
const resposta = await servidor.fetch(new Request("https://pizzaerenda.com.br/"), {}, {
  waitUntil() {},
  passThroughOnException() {},
});
if (resposta.status !== 200) throw new Error(`A página respondeu ${resposta.status}`);
const html = await resposta.text();
if (html.split("</head>").length !== 2) throw new Error("A página não tem um </head> único");
writeFileSync(`${SAIDA}/index.html`, html.replace("</head>", `${PIXEL}</head>`));

for (const nome of readdirSync("src/assets").filter((n) => n.endsWith(".asset.json"))) {
  const { url } = JSON.parse(readFileSync(`src/assets/${nome}`, "utf8"));
  const arquivo = await fetch(LOVABLE + url);
  if (!arquivo.ok) throw new Error(`${url} respondeu ${arquivo.status}`);
  mkdirSync(dirname(SAIDA + url), { recursive: true });
  writeFileSync(SAIDA + url, Buffer.from(await arquivo.arrayBuffer()));
}

console.log("Site montado em", SAIDA);
// Encerra mesmo que o servidor importado tenha deixado algo aberto.
process.exit(0);
