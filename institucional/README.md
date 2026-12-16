# Next Film — site institucional (conceito "Estúdio")

Site estático (HTML + CSS + JS, sem dependências). `python3 -m http.server` dentro desta pasta para ver localmente.

## Ideia
A Next apresentada como **estúdio**, com as soluções empacotadas como produtos:
**Next Brand · Next Social · Next Events · Next Live · Next Music · Next Studio**.

## Seções
1. Contagem de película 3-2-1 na abertura (uma vez por visita; clique pula).
2. **NEXT vira janela**: a palavra é recortada no laranja e, ao rolar, a câmera "entra" pelo X até a imagem (showreel do YouTube por trás no site publicado).
3. **Manifesto** que acende palavra por palavra com a rolagem + 3 princípios.
4. **Soluções** em cartões que se empilham (sticky), cada um com promessa, o que inclui, para quem e botão de conversa.
5. **Trabalhos** numa faixa que corre na horizontal enquanto se rola para baixo; cursor "Play" no desktop; vídeos em lightbox.
6. **Clientes** em grade.
7. **Contato**: escolher a solução já prepara a mensagem do WhatsApp; copiar e-mail; carreiras.

## Onde editar
- Textos e soluções: direto no `index.html` (bom para o Google).
- Vídeos: atributos `data-yt` (ID do YouTube).
- WhatsApp: `WHATSAPP` em `estudio.js` e links no HTML.
- Cores: `:root` em `estudio.css`; cor de cada solução no `style="--c:..."` do cartão.
