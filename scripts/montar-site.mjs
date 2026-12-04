// Monta o site estático publicado na Hostinger depois do `npm run build`.
// O Vite já pré-renderiza as páginas públicas; aqui só reunimos os arquivos e assets.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SAIDA = "site";
const LOVABLE = "https://screenshot-to-pixel-perfect-0806.lovable.app";

rmSync(SAIDA, { recursive: true, force: true });
cpSync(".output/public", SAIDA, { recursive: true });
rmSync(`${SAIDA}/_headers`, { force: true }); // só serve para Cloudflare

for (const pagina of ["index.html", "politica-de-privacidade/index.html"]) {
  if (!statSync(`${SAIDA}/${pagina}`, { throwIfNoEntry: false })) {
    throw new Error(`O build não gerou a página estática ${pagina}`);
  }
}

// O consentimento e o InitiateCheckout ficam no bundle React. Não injetamos o
// Pixel diretamente no HTML: publicidade só pode carregar após o visitante aceitar.
for (const nome of readdirSync("src/assets").filter((n) => n.endsWith(".asset.json"))) {
  const { url } = JSON.parse(readFileSync(`src/assets/${nome}`, "utf8"));
  const arquivo = await fetch(LOVABLE + url);
  if (!arquivo.ok) throw new Error(`${url} respondeu ${arquivo.status}`);
  mkdirSync(dirname(SAIDA + url), { recursive: true });
  writeFileSync(SAIDA + url, Buffer.from(await arquivo.arrayBuffer()));
}

console.log("Site montado em", SAIDA);
