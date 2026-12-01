# PINTEREST – manual do Agente Pinterest (criado em 30/11/2026)

Pedido do Vini (30/11, numa pergunta): "Sim, só grátis". Pinterest ORGÂNICO, verba R$ 0, 3 pins por dia de achadinhos de casa e
beleza (mesmo nicho do grupo: mulheres de 25 a 60 anos), com link do Mercado Livre e convite para o canal do WhatsApp.
Avaliação em 31/12 (critério no fim). Anúncio pago no Pinterest: só com novo "sim" do Vini.

## Conta
- Perfil: https://br.pinterest.com/blackachadinhos/ (nome "Black Achadinhos | Casa, Beleza e Cupons"). É a antiga conta comercial
  "CellwiseSheets", reaproveitada com o "sim" do Vini em 30/11: os pins antigos de planilhas em inglês ficam lá; NÃO apagar.
  O seletor do Gerenciador de negócios ainda mostra "CellwiseSheets": é normal.
- Site no perfil: canal do WhatsApp (https://whatsapp.com/channel/0029Vb9YZMPGk1FlqwWirj1t).
- Logada no CHROME do Vini (Claude in Chrome). Nunca no navegador embutido.
- Cadastrada no perfil de afiliado do Mercado Livre (Outra rede) em 30/11. Etiqueta do ML: `pinterest` (criada em 30/11).
- Pastas: "Achadinhos de Cozinha e Casa" (criada em 30/11) e "Achadinhos de Beleza" (criada em 30/11 pelo Agente Pinterest).
  Criar no máximo mais 1 quando precisar: "Organização da Casa". Não criar outras.

## Portões (qualquer "não" = anotar no diario.md e terminar)
1. Existe linha de HOJE em "Feito" (fim deste arquivo) com 3 pins? Então terminar ("Pinterest: já postado hoje").
2. Aviso do Pinterest (spam, restrição, conta suspensa, captcha)? PARAR, anotar "PINTEREST BLOQUEADO: <texto>" e não tentar de novo.
   Não resolver captcha. O Diretor avisa o Vini no domingo.
3. Pedido de login? Anotar "PINTEREST: login caiu" e terminar (só o Vini entra).

## Passo a passo (1 aba no Chrome; fechar no fim)
1. ESCOLHER 3 produtos do nicho (casa, cozinha, organização, beleza, moda feminina), 1 de cada se der, sem repetir os últimos 14 dias
   de "Feito". Fonte: Central de afiliados > filtro "Ganhos extras" + busca por palavra (ex.: "potes", "organizador", "skincare",
   "cinta"), ou a fila/ do Curador se tiver oferta do nicho com menos de 24 h. Critérios: nota 4,6+, +1 mil vendidos, R$ 20 a R$ 300,
   foto principal limpa. Preferir produtos visuais (cozinha, organização, decoração) e com "ganhos extras".
   Fora: remédio, suplemento com promessa, cigarro, álcool, adulto, armas, pós-cirúrgico. Cinta: sem promessa de emagrecer/reduzir medidas.
2. Na página do produto (endereço normal, sem clicar em link nosso): ler preço, preço "de" (só se houver riscado) e nota com
   javascript: `[...document.querySelectorAll('.ui-pdp-price__main-container .andes-money-amount')].slice(0,3).map(e=>e.getAttribute('aria-label')).join(' | ')`
   (o 1º com "Antes:" é o riscado). Foto: `document.querySelector('.ui-pdp-gallery__figure img, figure img')`, pegar data-zoom ou src,
   abrir a imagem numa aba, `zoom` da área da foto com `save_to_disk` e o MOUSE FORA da foto. Copiar o arquivo salvo para
   /home/claude/pins/ (o envio de arquivo só aceita arquivos da sessão).
3. Montar a imagem: `python3 pinterest/fazer_pin.py --foto F --chamada "Achadinho de cozinha" --nome "<nome curto, até ~35 letras>"
   --preco P [--de D] --data DD/MM --saida /home/claude/pins/pinN.jpg`. Abrir o jpg (Read) e conferir preço e nome.
4. Link: endereço da página do produto (sem o que vem depois de "?" ou "#") + `?matt_word=pinterest&matt_tool=58037177`.
5. Publicar em https://br.pinterest.com/pin-creation-tool/ : `find` "Carregamento de arquivo" (file input escondido) e `file_upload`
   do jpg; Título (até 100 letras, com as palavras que a pessoa busca: "kit potes de vidro hermético para marmita");
   Descrição começando por "Publicidade · link de afiliado." + para que serve + "por R$ X no Mercado Livre (de R$ Y), preço conferido
   em DD/MM, pode mudar." + "Mais achadinhos de casa e cupons no nosso canal do WhatsApp (link no perfil). Canal independente (não oficial).";
   Link do passo 4; Pasta certa; NÃO marcar "modificado por IA" (a imagem é montada por código, a foto é a real). Publicar.
   Esperar ~2 min entre um pin e outro.
6. Registrar: 1 linha em "Feito" (data | produto, preço, % ganhos | endereço do pin se aparecer) e 1 linha no diario.md
   ("Pinterest: 3 pins publicados"). Commit e push no ramo telegram (`[skip netlify]`).

## Regras
- Só o perfil Black Achadinhos age. Não comentar, não seguir em massa, não mandar mensagem, não salvar pins de outras pessoas em massa.
- Máximo 3 pins por dia, sempre produto diferente e imagem nossa. Nunca copiar imagem ou vídeo de outra pessoa.
- Preço e "de" iguais à página na hora. Nunca "estoque limitado", "últimas unidades", "melhor preço".
- Nunca nome, foto ou dado do Vini. Não mexer em pins antigos de planilhas.
- Nada de anúncio pago, "Promover" ou cartão.

## Avaliação em 31/12 (o Diretor anota; quem decide é o Vini)
Ler no painel do ML a etiqueta `pinterest` (cliques e vendas) e no Pinterest as impressões e cliques de saída do mês.
Continuar se: 300+ cliques no ML OU 3+ vendas no mês. Abaixo disso: propor parar ou mudar o tipo de produto.

## Feito (data | produtos | observações)
- 30/11 | Kit 10 potes de vidro herméticos 370 ml Starhouse, R$ 64,99 de R$ 149,90, ganhos 12% | 1º pin, feito pelo Claude principal
  (teste do fluxo). Pasta "Achadinhos de Cozinha e Casa".
- 30/11 | Organizador porta-talheres extensível (extensor duplo), R$ 54,95 de R$ 119,00, 4,9, +10 mil vendidos, % ganhos não lido |
  https://br.pinterest.com/pin/591590101097994862/ (pasta Cozinha e Casa) · Agente Pinterest
- 30/11 | Kit 7 organizadores de acrílico (maquiagem/gaveta), R$ 36,69 de R$ 59,87, 4,9, +10 mil vendidos, % ganhos não lido |
  https://br.pinterest.com/pin/591590101097994885/ (pasta Achadinhos de Beleza, criada hoje) · Agente Pinterest. Total do dia: 3 pins.
  Nos 2 pins do agente: descrição com os LINKS DA CASA (grupo + canal) e "Marcar como modificado por IA" LIGADO, por juridico.md
  itens 18 e LINKS DA CASA (o passo 5 deste manual diz o contrário; o Diretor decide e ajusta o manual).

- 01/12 | Kit 6 potes organizadores de geladeira Starhouse (tampa com trava + escorredor), R$ 69,90 (sem riscado), 4,9, +1000 vendidos |
  https://br.pinterest.com/pin/591590101098012293/ (pasta Cozinha e Casa) · Agente Pinterest
- 01/12 | Kit 7 pincéis de maquiagem Macrilan Noir ED009, R$ 78,90 de R$ 109,48, 4,9, +10 mil vendidos |
  https://br.pinterest.com/pin/591590101098012309/ (pasta Achadinhos de Beleza) · Agente Pinterest
- 01/12 | Kit 50 cabides de veludo slim antideslizante, R$ 60,90 em outros meios (R$ 57,85 no Pix) de R$ 72,90, 4,9, +10 mil vendidos |
  https://br.pinterest.com/pin/591590101098012328/ (pasta Cozinha e Casa) · Agente Pinterest. Total do dia: 3 pins. % ganhos não lido
  (escolha pela busca do ML). Mantido o mesmo critério de 30/11: rótulo de IA LIGADO e LINKS DA CASA na descrição (juridico.md).
