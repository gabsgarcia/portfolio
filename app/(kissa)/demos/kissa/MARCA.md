# Marca: Kissa 喫茶

Leia antes de criar ou mudar qualquer parte da Kissa (PT em `app/(kissa)`, EN em `app/(kissa-en)`). Termine conferindo as checagens.

## Ideia

Café de bairro japonês na Vila Mariana (SP), fictício. Matcha é a estrela. Clima de "luz da manhã na janela": papel cru, verde matcha, tinta sumi e um carimbo vermelho pequeno. Cultura japonesa com detalhe e respeito, nunca caricatura.

## Paleta (`components/kissa/kissa.css`)

| Nome | Hex | Uso |
| --- | --- | --- |
| Washi | `#e8e6d9` (tom escuro `#dcd9c8`) | fundo da página |
| Koicha | `#2e4128` (escuro `#243421`) | cor dominante, botão "Pedir no iFood", faixas |
| Usucha | `#b4c77a` | acento claro sobre koicha |
| Sumi | `#23241f` (suave `#55574c`) | texto |
| Shu | `#b5372a` | só o carimbo hanko 喫茶 |

## Fontes

- **Zen Kaku Gothic New**: todo o texto, latino e japonês.
- **Shippori Mincho ExtraBold**: só no carimbo 喫茶, já convertido em path (`components/kissa/stampGlyphs.ts`).

## Forma e foto

- Raio pequeno (`4px`). Nada de cards arredondados com sombra cinza.
- Fotos: perto, ângulo ~45°, fundo desfocado, luz lateral natural, madeira clara e cerâmica feita à mão. Sem salão inteiro (a IA inventa), sem pessoas posando. Um assunto por foto.
- Nomes japoneses aparecem na escrita original + significado em português.

## Movimento

O único momento: sombra de folhas balançando sobre a foto do hero (só na parede) e o carimbo. Cardápio, horário e mapa ficam parados (zonas calmas). Reduced motion: tudo parado.

## Nunca

- Sakura, samurai, fonte "estilo japonês" falsa, japonês errado.
- A paleta da Gabi (violeta, pêssego, coral) ou o creme + terracota de IA.
- Vermelho fora do carimbo.

## Checagens

- [ ] Fundo washi, texto sumi, verde koicha dominante.
- [ ] Vermelho shu só no carimbo 喫茶.
- [ ] Todo nome japonês tem o significado ao lado.
- [ ] O botão "Pedir no iFood" é o único botão cheio de verde no topo.
- [ ] Cardápio e horário sem animação.
- [ ] Favicon e prévia de link mostram o carimbo, não o "gg".
- [ ] Links e botões com 44px de toque; foco visível.
- [ ] Com reduced motion as folhas param.
