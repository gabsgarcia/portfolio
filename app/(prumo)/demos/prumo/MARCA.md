# Marca: Prumo, pilates clínico

Leia antes de criar ou mudar qualquer parte do Prumo (PT em `app/(prumo)`, EN em `app/(prumo-en)`). Termine conferindo as checagens.

## Ideia

Estúdio de pilates clínico fictício em Funcionários, BH, com fisioterapeuta em toda aula. O site acalma quem tem medo da primeira aula. Visual de "prancha de anatomia": papel quadriculado, desenho de linha em tinta azul, o fio de prumo como símbolo.

## Paleta (`components/prumo/prumo.css`)

| Nome | Hex | Uso |
| --- | --- | --- |
| Papel | `#ebe9e3` (claro `#f5f4f0`) | fundo, com grade azul fina a cada 24px e forte a cada 120px |
| Tinta azul | `#1f3a6e` | desenhos, títulos, marca, foco |
| Texto | `#1c2232` (secundário `#4f566a`) | texto corrido |
| Tijolo | `#a3412a` | só o botão de agendar |
| Blueprint | `#172a52` com linhas `#c9d5ee` | seção de mitos invertida |

## Fontes

- **Schibsted Grotesk**: leitura e títulos.
- **IBM Plex Sans Condensed**: só legendas dos desenhos, como rótulo de prancha técnica.

## Forma e imagem

- Raio `6px`. Desenho de linha em vez de foto; só 2 ou 3 fotos de detalhe do equipamento (geradas no Gemini, que acerta a estrutura).
- O símbolo é o prumo: uma linha e um peso em losango.

## Movimento

O boneco endireita a postura com o scroll e o fio de prumo desce no passo a passo da primeira aula. Valores, formulário e chat ficam parados (zonas calmas). Reduced motion: tudo parado.

## Texto

Calmo, explica sem assustar, sem promessa de cura. O chat sempre termina com o botão de agendar ou falar com a recepção e avisa que não substitui avaliação.

## Nunca

- Branco hospitalar, foto de banco de imagem, gente sorrindo para a câmera.
- Tijolo em qualquer coisa que não seja agendar.
- A paleta da Gabi (violeta, pêssego, coral).

## Checagens

- [ ] Fundo papel quadriculado, nunca branco puro.
- [ ] Só o botão de agendar usa tijolo.
- [ ] Legendas dos desenhos em Plex Condensed; o resto em Schibsted.
- [ ] Chat com input de 16px, Enter envia, botão de parar, aviso de uma linha.
- [ ] Valores, formulário e chat sem animação.
- [ ] Favicon e prévia de link mostram o prumo azul.
- [ ] Links e botões com 44px de toque; foco azul visível.
- [ ] Com reduced motion o boneco e o fio ficam parados.
