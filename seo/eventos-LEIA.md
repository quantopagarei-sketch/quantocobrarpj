# Como ler seo/eventos.csv (uso do site por dia)

Cada número = quantas VISITAS fizeram aquilo no dia (conta 1 por visita, mesmo que a pessoa clique várias vezes). Anônimo, sem dados pessoais. Gravado às 20h17 pelo GitHub Actions (visitas.yml); a linha de ontem é corrigida na leitura seguinte, então o número de um dia só é definitivo no dia seguinte. De 08/11 a 09/11/2026 o uso de imposto e supermercado caiu em c-outra (corrigido em 09/11), a partir do script /eventos.js presente em todas as páginas.

Calculadoras usadas (pessoa mexeu em algum campo):
- c-cltpj: CLT x PJ (home) · c-split: split payment (home ou /split-payment/) · c-imposto: "Meu imposto" (/impostos/; na home até 08/11) · c-super: supermercado (/impostos/; na home até 08/11)
- c-mei2027: /mei-2027/ · c-meilimite: /mei-passou-do-limite/ · c-hora: /quanto-cobrar-por-hora/ · c-relmei: /relatorio-mensal-mei/ · c-tabela: /clt-pj/ · c-outra: outras

Cliques:
- k-whatsapp: compartilhar no WhatsApp · k-contador: botões "falar com um contador" · k-guia: chamadas para o e-book · k-pdf: baixou o PDF do e-book
- k-contabti: cliques no link da parceira Contabilidade TI
- k-ton: cliques em qualquer link da maquininha Ton (afiliado). Começou a ser contado em 10/12/2026; de 06/12 a 10/12 os cliques da Ton caíam em k-contador (que ficou em 0, então 0 cliques na Ton nesse período; as linhas antigas foram preenchidas com 0).
- k-vende-sim / k-vende-nao: respostas à pergunta "Você vende e recebe por Pix?" em /split-payment/tabela-pix-2027/ (desde 17/12/2026; nas linhas antigas o campo fica vazio = não existia). O botão da Ton dessa página só aparece depois do "Sim", então comparar k-ton com k-vende-sim.
- m-visita1 / m-visita2: visitas vindas do anúncio do Meta, opção 1 ("R$ 50 no Pix") e opção 2 ("Falta um item"), desde 17/12/2026. m-ton1 / m-ton2: dessas visitas, quantas clicaram na Ton (também contam em k-ton). Identificadas por utm_source=meta e utm_content=op1/op2.
- k-produto: links de produtos (Hotmart) · k-externo: links para outros sites (gov.br etc.)

Formulários enviados: f-contador (pedido de contador) · f-guia (download do e-book com cadastro)

Antes de 01/11/2026 não havia medição (linhas começam em 01/11). Não remover /eventos.js nem a linha <script src="/eventos.js"> das páginas; toda página nova deve ter essa linha antes de </body>.
