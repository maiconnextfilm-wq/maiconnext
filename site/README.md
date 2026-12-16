# Site Next Film (nova versão)

Site estático (HTML + CSS + JS, sem build e sem dependências). Para ver localmente:

```bash
cd site && python3 -m http.server 8000   # abra http://localhost:8000
```

Para publicar, suba a pasta `site/` inteira em qualquer hospedagem estática (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger…).

## Onde editar

- **Serviços** (títulos, textos, entregas, "ideal para", vídeo e imagem de cada um): array `SERVICOS` no início de `main.js`.
  Vídeo: `{yt: 'ID'}` para YouTube ou `{vimeo: 'ID'}` para Vimeo; `null` mostra só a imagem.
- **Trabalhos em cartaz**: botões `.work` em `index.html` (`data-yt` = ID do YouTube).
- **Vídeo de fundo do topo**: `data-yt` em `.hero__video` (`index.html`).
- **WhatsApp / e-mail**: constantes `WHATSAPP` e `EMAIL` em `main.js` e os links no `index.html`.
- **Cores e fontes**: variáveis no `:root` de `styles.css`.
- **Logos de clientes**: `assets/clientes/`.

## Estrutura

1. Topo com o showreel em vídeo e interface de câmera (REC, timecode)
2. Faixa de clientes
3. **Serviços como uma ilha de edição**: filtro por perfil (marcas, artistas, eventos, pós), monitor que toca o vídeo do serviço, lista de clipes e timeline
4. Como trabalhamos (briefing → estreia) + formatos de entrega
5. Trabalhos em cartaz (vídeos em lightbox)
6. Sobre
7. Briefing em 30 segundos que monta a mensagem e abre o WhatsApp
8. Trabalhe conosco + rodapé
