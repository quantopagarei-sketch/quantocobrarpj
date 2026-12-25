// Monta a pasta _site que o Cloudflare Pages publica.
// Fica de fora tudo o que é interno (anotações dos agentes e outros projetos).
import { cpSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FORA = new Set(['.git', '.github', '_site', 'node_modules', 'functions', 'cloudflare', 'netlify.toml',
  'seo', 'gestao', 'etsy', 'kdp', 'pinterest', 'afiliados', 'tiktok-efeitos']);
const OUT = '_site';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const n of readdirSync('.')) {
  if (FORA.has(n) || n.startsWith('.')) continue;
  cpSync(n, join(OUT, n), { recursive: true });
}

// Formulários: no Netlify ele mesmo recebia; aqui quem recebe é functions/formulario.js
let forms = 0;
const anda = d => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { anda(p); continue; }
    if (!n.endsWith('.html')) continue;
    const a = readFileSync(p, 'utf8');
    const b = a.replaceAll('no nosso provedor de hospedagem (Netlify) e no nosso e-mail', 'em uma planilha na nossa conta do Google e no nosso e-mail').replaceAll('(Netlify e Brevo)', '(Google, Cloudflare e Brevo)').replace(/<form name="(contador|guia)" method="POST" action="[^"]*" data-netlify="true" netlify-honeypot="bot-field">/g,
      (_, nome) => { forms++; return `<form name="${nome}" method="POST" action="/formulario">`; });
    if (/data-netlify/.test(b)) throw new Error('Formulário ainda no padrão do Netlify em ' + p);
    if (a !== b) writeFileSync(p, b);
  }
};
anda(OUT);
if (!forms) throw new Error('Nenhum formulário encontrado');

// Redirecionamentos 301: lidos do netlify.toml, com e sem barra no fim
const toml = readFileSync('netlify.toml', 'utf8');
const red = [];
for (const bloco of toml.split('[[redirects]]').slice(1)) {
  const v = k => (bloco.match(new RegExp(`^\\s*${k}\\s*=\\s*"?([^"\\n]+)"?`, 'm')) || [])[1];
  if (v('status') !== '301') continue; // os 404 não são necessários: as pastas internas nem são publicadas
  const de = v('from').replace(/\/$/, '');
  red.push(`${de} ${v('to')} 301`, `${de}/ ${v('to')} 301`);
}
writeFileSync(join(OUT, '_redirects'), red.join('\n') + '\n');

// O endereço provisório (pages.dev) não pode aparecer no Google
writeFileSync(join(OUT, '_headers'), `/guia-split-payment/guia-split-payment-2027.pdf
  X-Robots-Tag: noindex

https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
`);
console.log(`Pronto: ${forms} formulários e ${red.length} redirecionamentos`);
