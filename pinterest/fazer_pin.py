"""Monta a imagem do Pin (1000x1500) a partir da foto do produto.
Uso: python3 pinterest/fazer_pin.py --foto FOTO --chamada "ACHADINHO DE COZINHA" --nome "Kit 10 potes de vidro" \
       --preco 64.99 [--de 149.90] --data 30/11 --saida PASTA/pin.jpg
A foto é a principal do anúncio, sem editar (print com o mouse FORA da foto)."""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

FONTE = Path(__file__).resolve().parent.parent / 'reels' / 'fonts' / 'DejaVuSans-Bold.ttf'
AMARELO, BRANCO, CINZA, FUNDO = (255, 214, 0), (255, 255, 255), (200, 200, 200), (14, 14, 16)


def brl(v):
    s = f'{v:,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
    return 'R$ ' + s


def fonte(t):
    return ImageFont.truetype(str(FONTE), t)


def cabe(d, texto, tam, larg):
    while tam > 26 and d.textlength(texto, font=fonte(tam)) > larg:
        tam -= 2
    return tam


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--foto', required=True)
    ap.add_argument('--chamada', required=True)
    ap.add_argument('--nome', required=True)
    ap.add_argument('--preco', type=float, required=True)
    ap.add_argument('--de', type=float)
    ap.add_argument('--data', required=True)
    ap.add_argument('--saida', required=True)
    a = ap.parse_args()
    if a.de and a.de <= a.preco:
        raise SystemExit('ERRO: --de precisa ser maior que --preco (ou tire o --de)')
    W, H = 1000, 1500
    im = Image.new('RGB', (W, H), FUNDO)
    d = ImageDraw.Draw(im)
    foto = Image.open(a.foto).convert('RGB')
    lado = min(foto.size)
    x0, y0 = (foto.width - lado) // 2, (foto.height - lado) // 2
    im.paste(foto.crop((x0, y0, x0 + lado, y0 + lado)).resize((1000, 1000)), (0, 230))
    t = cabe(d, a.chamada.upper(), 52, 940)
    d.text((W / 2, 70), a.chamada.upper(), font=fonte(t), fill=AMARELO, anchor='mm')
    t = cabe(d, a.nome, 50, 940)
    d.text((W / 2, 150), a.nome, font=fonte(t), fill=BRANCO, anchor='mm')
    d.rounded_rectangle((230, 1262, 770, 1362), 40, fill=AMARELO)
    d.text((W / 2, 1312), brl(a.preco), font=fonte(72), fill=(0, 0, 0), anchor='mm')
    linha = (f'de {brl(a.de)} · ' if a.de else '') + f'preço conferido em {a.data}, pode mudar'
    d.text((W / 2, 1405), linha, font=fonte(cabe(d, linha, 30, 960)), fill=CINZA, anchor='mm')
    d.text((W / 2, 1455), 'Black Achadinhos · Publicidade · link de afiliado', font=fonte(30), fill=CINZA, anchor='mm')
    Path(a.saida).parent.mkdir(parents=True, exist_ok=True)
    im.save(a.saida, quality=90)
    print('OK', a.saida)


if __name__ == '__main__':
    main()
