# Next Film — Funil de conversão

Página única com **um objetivo**: levar o visitante ao diagnóstico gratuito e entregar o lead pronto no WhatsApp.

```bash
cd funil && python3 -m http.server 8000   # http://localhost:8000
```
Link que já abre o diagnóstico (bio do Instagram, anúncios, QR code): `https://SEU-DOMINIO/#diagnostico`

## Jornada
1. **Gancho** — "Sua marca posta. Mas alguém lembra dela?" + botão principal e atalhos por objetivo (já pulam a 1ª pergunta).
2. **"Quantas dessas são você?"** — o visitante marca as dores; o texto reage e chama para o diagnóstico. As dores marcadas vão junto na mensagem do lead.
3. **Método** — Estratégia → Produção → Multiplicação → Presença (abas que giram sozinhas). Posiciona a Next além da produção.
4. **Calculadora** — "uma diária rende quanto conteúdo?" (slider + opções).
5. **Vídeos** — trilho de vídeos verticais que abrem em tela cheia.
6. **Oferta** — o que a pessoa recebe no diagnóstico.
7. **FAQ** — quebra objeções (preço, cidade, "não sei o que gravar", prazo).
8. **CTA final** + barra fixa no celular.

**Diagnóstico** (tela cheia, 5 perguntas, atalhos 1–6 no teclado) → **resultado**: nota de presença 0–100, barras de
qualidade / frequência / estratégia / alcance, o principal gargalo, plano recomendado com peças e cronograma de 4 semanas
(ou 15 dias se urgente) → **lead**: nome + WhatsApp + empresa → abre o WhatsApp da Next com tudo preenchido.

## Configurar
Em `funil.js`, objeto `CONFIG`:
- `whatsapp`: número que recebe os leads.
- `leadEndpoint`: (opcional) URL que recebe cada lead em JSON por POST, para guardar numa planilha/CRM
  (Google Apps Script, Make, Zapier, Formspree…). Vazio = só WhatsApp.

Textos editáveis em `funil.js`: `PERGUNTAS`, `RECOMENDACOES`, `AJUSTES` (por tipo de negócio), `DICAS`, `METODO`, `POR_DIARIA` (calculadora).

## Métricas
Cada passo envia um evento para `dataLayer` (Google Tag Manager), `gtag` (GA4) e `fbq` (Meta Pixel), se instalados no `<head>`:
`diagnostico_aberto` (com `origem` do botão), `diagnostico_inicio`, `diagnostico_passo`, `diagnostico_concluido`,
`diagnostico_abandonado`, `generate_lead` (vira `Lead` no Pixel), `dor_marcada`, `calculadora_uso`, `metodo_aba`, `video_play`, `scroll`.
UTMs, `fbclid` e `gclid` da URL vão junto no lead.
