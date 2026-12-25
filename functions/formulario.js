// Recebe os formulários do site (contador e guia) no Cloudflare Pages.
// Guarda o pedido no Formulário Google "Pedidos do site Quanto Eu Pago", que avisa por e-mail e alimenta a planilha.
const DESTINO = 'https://docs.google.com/forms/d/e/1FAIpQLScaRYqIMt18gXOLTWOHCbAjFK2kX20YNIqkohmtltGGiPELwg/formResponse';
const ASSUNTO = 'entry.1617641599';
const DADOS = 'entry.2125908087';
const FORMS = {
  contador: { volta: '/obrigado/', obrigatorios: ['nome', 'whatsapp', 'situacao'] },
  guia: { volta: '/guia-split-payment/baixar/', obrigatorios: ['nome', 'email', 'empresa'] },
};
const CAMPOS = { pagina: 'Página', nome: 'Nome', whatsapp: 'WhatsApp', email: 'E-mail', situacao: 'O que precisa',
  area: 'Área', faturamento: 'Faturamento', empresa: 'Situação', consentimento: 'Consentimento', quer_contador: 'Quer contador' };

const vai = (url, para) => Response.redirect(new URL(para, url).toString(), 303);
const erro = (msg, status) => new Response(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Não deu certo</title><body style="font:18px/1.5 system-ui;max-width:34em;margin:15vh auto;padding:0 20px;color:#14241e"><h1>Seu pedido não foi enviado</h1><p>${msg}</p><p>Se preferir, escreva para <a href="mailto:quantopagarei@gmail.com">quantopagarei@gmail.com</a>.</p><p><a href="javascript:history.back()">Voltar ao formulário</a></p></body></html>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  let f;
  try { f = await request.formData(); } catch { return erro('Tente preencher de novo.', 400); }
  const v = k => String(f.get(k) ?? '').replace(/\s+/g, ' ').trim().slice(0, 200);
  const nome = v('form-name');
  const form = Object.hasOwn(FORMS, nome) ? FORMS[nome] : null;
  if (!form) return erro('Tente preencher de novo.', 400);
  if (v('bot-field')) return vai(request.url, form.volta); // robô: finge que deu certo e não guarda
  if (v('consentimento') !== 'sim' || form.obrigatorios.some(k => !v(k)))
    return erro('Faltou preencher um campo obrigatório ou marcar a autorização.', 400);

  const linhas = Object.entries(CAMPOS).filter(([k]) => v(k)).map(([k, r]) => `${r}: ${v(k)}`);
  try {
    const r = await fetch(env.DESTINO_FORM || DESTINO, { method: 'POST', body: new URLSearchParams({ [ASSUNTO]: nome, [DADOS]: linhas.join('\n') }) });
    if (!r.ok) throw new Error('Google respondeu ' + r.status);
  } catch (e) {
    console.error('Pedido não gravado:', e.message);
    if (nome === 'guia') return vai(request.url, form.volta); // o guia é entregue mesmo assim
    return erro('Tivemos um problema do nosso lado. Tente de novo em alguns minutos.', 502);
  }
  return vai(request.url, form.volta);
}
export const onRequestGet = ({ request }) => vai(request.url, '/');
