/* NEXT FILM — Funil de conversão (sem dependências)
   Fluxo: gancho -> interações (dores, método, calculadora, vídeos) -> diagnóstico -> resultado -> lead no WhatsApp */
(() => {
  'use strict';

  // ================= CONFIGURAÇÃO =================
  const CONFIG = {
    whatsapp: '5551998337999',
    // Opcional: URL que recebe os leads por POST (JSON). Ex.: Google Apps Script, Make, Zapier, Formspree.
    // Deixe vazio para enviar só pelo WhatsApp.
    leadEndpoint: '',
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  // ================= RASTREAMENTO =================
  // Envia eventos para Google Tag Manager / GA4 / Meta Pixel se estiverem instalados na página.
  const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => /^utm_|^fbclid$|^gclid$/.test(k)));
  window.dataLayer = window.dataLayer || [];
  function track(event, params = {}) {
    window.dataLayer.push({event, ...params});
    if (typeof window.gtag === 'function') window.gtag('event', event, params);
    if (typeof window.fbq === 'function') {
      if (event === 'generate_lead') window.fbq('track', 'Lead', params);
      else window.fbq('trackCustom', event, params);
    }
  }

  // ================= HERO =================
  const heroVideo = $('.hero__video');
  if (heroVideo && !reduceMotion && window.innerWidth > 700) {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${heroVideo.dataset.yt}?autoplay=1&mute=1&controls=0&loop=1&playlist=${heroVideo.dataset.yt}&playsinline=1&rel=0&modestbranding=1`;
    f.title = 'Showreel Next Film'; f.allow = 'autoplay'; f.tabIndex = -1;
    f.addEventListener('load', () => setTimeout(() => heroVideo.classList.add('is-ready'), 1200));
    heroVideo.appendChild(f);
  }
  const strip = $('.strip');
  strip.innerHTML += strip.innerHTML;
  $$('img', strip).slice(strip.children.length / 2).forEach((i) => { i.alt = ''; i.setAttribute('aria-hidden', 'true'); });

  // ================= DORES =================
  const dores = [];
  const painText = $('#pain-text');
  const painCta = $('#pain-cta');
  $$('.pain__card').forEach((card) => card.addEventListener('click', () => {
    const on = card.getAttribute('aria-pressed') !== 'true';
    card.setAttribute('aria-pressed', on);
    const txt = card.textContent.trim();
    if (on) dores.push(txt); else dores.splice(dores.indexOf(txt), 1);
    const n = dores.length;
    painText.innerHTML = n === 0 ? 'Escolha pelo menos uma frase.'
      : n === 1 ? '<b>1 de 6.</b> Já é um sinal: dá para fazer melhor.'
      : n <= 3 ? `<b>${n} de 6.</b> Sua marca está deixando atenção (e dinheiro) na mesa.`
      : `<b>${n} de 6.</b> Está na hora de levar o seu audiovisual a sério.`;
    painCta.hidden = n === 0;
    track('dor_marcada', {total: n});
  }));

  // ================= MÉTODO (abas com troca automática) =================
  const METODO = [
    {t: 'Estratégia antes da câmera', p: 'Entendemos o seu objetivo, o seu público e o que o concorrente está fazendo. Daí sai o roteiro e um plano de conteúdo, não só uma ideia de vídeo.',
      i: ['Diagnóstico do seu momento', 'Roteiro e linha criativa', 'Calendário de publicação', 'Referências aprovadas antes do set']},
    {t: 'Produção com padrão de cinema', p: 'Equipe enxuta, equipamento de cinema e direção que deixa qualquer pessoa à vontade na frente da câmera.',
      i: ['Captação em 4K e drone', 'Luz e áudio profissionais', 'Direção de quem aparece', 'Foto e vídeo na mesma diária']},
    {t: 'Uma gravação, dezenas de peças', p: 'Cada diária é planejada para virar conteúdo para semanas: vídeo principal, Reels, Stories e cortes para anúncio.',
      i: ['Vídeo principal em 16:9', 'Reels e TikToks em 9:16', 'Cortes de 15s para anúncio', 'Legendas e motion graphics']},
    {t: 'Presença que dura', p: 'Entregamos tudo pronto para publicar e acompanhamos o que performa melhor para a próxima rodada ser ainda mais certeira.',
      i: ['Pacote pronto para postar', 'Orientação de publicação', 'Leitura do que funcionou', 'Planos mensais de conteúdo']},
  ];
  const tabs = $$('.method__steps button');
  const panel = $('#method-panel');
  let metodoAuto = !reduceMotion;
  let metodoTimer;
  function showMetodo(i, auto = false) {
    const m = METODO[i];
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.classList.toggle('is-auto', auto && j === i); });
    panel.innerHTML = `<div><h3>${m.t}</h3><p>${m.p}</p></div><ul>${m.i.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    clearTimeout(metodoTimer);
    if (metodoAuto) metodoTimer = setTimeout(() => showMetodo((i + 1) % METODO.length, true), 6000);
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => { metodoAuto = false; showMetodo(i); track('metodo_aba', {aba: i + 1}); }));
  // só começa a girar quando a seção aparece na tela
  const methodSec = $('.method');
  if ('IntersectionObserver' in window) {
    showMetodo(0, false);
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { showMetodo(0, true); o.disconnect(); } }, {threshold: .4}).observe(methodSec);
  } else showMetodo(0);

  // ================= CALCULADORA =================
  const POR_DIARIA = {reels: 8, stories: 15, ads: 4};
  const NOMES = {principal: 'Vídeo principal', reels: 'Reels / TikToks', stories: 'Stories', ads: 'Cortes para anúncio'};
  const range = $('#calc-range');
  const shown = {total: 0, semanas: 0};
  function animateNum(el, key, to) {
    const from = shown[key]; shown[key] = to;
    if (reduceMotion) { el.textContent = to; return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 500);
      el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function calc() {
    const d = +range.value;
    $('#calc-dias').textContent = d;
    const on = $$('#calc-toggles input:checked').map((i) => i.value);
    const qt = {
      principal: on.includes('principal') ? Math.ceil(d / 2) : 0,
      reels: on.includes('reels') ? POR_DIARIA.reels * d : 0,
      stories: on.includes('stories') ? POR_DIARIA.stories * d : 0,
      ads: on.includes('ads') ? POR_DIARIA.ads * d : 0,
    };
    const total = Object.values(qt).reduce((a, b) => a + b, 0);
    const semanas = Math.round((qt.principal + qt.reels + qt.ads) / 3);
    animateNum($('#out-total'), 'total', total);
    animateNum($('#out-semanas'), 'semanas', semanas);
    $('#calc-list').innerHTML = Object.entries(qt).filter(([, v]) => v).map(([k, v]) => `<li>${NOMES[k]} <b>${v}</b></li>`).join('');
  }
  range.addEventListener('input', calc);
  range.addEventListener('change', () => track('calculadora_uso', {diarias: +range.value}));
  $$('#calc-toggles input').forEach((i) => i.addEventListener('change', calc));
  calc();

  // ================= VÍDEOS =================
  const lb = $('#lightbox');
  const lbFrame = $('.lightbox__frame');
  $$('.reel').forEach((r) => {
    r.style.backgroundImage = `url(https://i.ytimg.com/vi/${r.dataset.yt}/hqdefault.jpg), url(${r.dataset.fb})`;
    r.setAttribute('aria-label', `Assistir ${r.textContent.trim()}`);
    r.addEventListener('click', () => {
      lbFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${r.dataset.yt}?autoplay=1&rel=0&modestbranding=1" title="${esc(r.textContent.trim())}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      lb.showModal();
      track('video_play', {video: r.dataset.yt});
    });
  });
  $('.lightbox__close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('close', () => { lbFrame.innerHTML = ''; });

  // ================= DIAGNÓSTICO =================
  const PERGUNTAS = [
    {id: 'objetivo', q: 'Qual é o seu principal objetivo agora?', hint: 'Escolha o que mais importa nos próximos meses.', opts: [
      {v: 'vender', l: 'Vender mais', s: 'Gerar procura pelo produto ou serviço'},
      {v: 'marca', l: 'Ser lembrado', s: 'Fortalecer a marca e passar confiança'},
      {v: 'evento', l: 'Lotar meu evento', s: 'Vender ingresso e criar desejo pela próxima'},
      {v: 'musica', l: 'Lançar minha música', s: 'Clipe, live set ou lançamento'},
      {v: 'interno', l: 'Comunicar para dentro', s: 'Time, parceiros ou investidores'},
    ]},
    {id: 'negocio', q: 'O que melhor descreve você?', hint: 'Assim ajustamos o formato ao seu mercado.', opts: [
      {v: 'servico', l: 'Empresa de serviços'},
      {v: 'produto', l: 'Produto, varejo ou e-commerce'},
      {v: 'casa', l: 'Bar, restaurante ou casa noturna'},
      {v: 'artista', l: 'Artista, DJ ou banda'},
      {v: 'produtor', l: 'Produtor de eventos'},
      {v: 'agencia', l: 'Agência atendendo um cliente'},
    ]},
    {id: 'hoje', q: 'Como está o seu vídeo hoje?', hint: 'Sem julgamento. É só o ponto de partida.', opts: [
      {v: 'nada', l: 'Quase não usamos vídeo'},
      {v: 'celular', l: 'Gravamos no celular, sem planejamento'},
      {v: 'constante', l: 'Postamos sempre, mas sem padrão visual'},
      {v: 'produtora', l: 'Já trabalhamos com produtora'},
    ]},
    {id: 'canais', multi: true, q: 'Onde o seu público te encontra?', hint: 'Pode marcar mais de uma.', opts: [
      {v: 'instagram', l: 'Instagram'}, {v: 'tiktok', l: 'TikTok'}, {v: 'youtube', l: 'YouTube'},
      {v: 'site', l: 'Site e Google'}, {v: 'anuncios', l: 'Anúncios pagos'}, {v: 'presencial', l: 'Eventos e loja física'},
    ]},
    {id: 'prazo', q: 'Para quando você precisa?', hint: 'Última pergunta.', opts: [
      {v: 'urgente', l: 'Urgente', s: 'Nos próximos 15 dias'},
      {v: 'mes', l: 'Este mês'},
      {v: 'tri', l: 'Nos próximos 3 meses'},
      {v: 'planejando', l: 'Estou só planejando'},
    ]},
  ];

  const RECOMENDACOES = {
    vender: {titulo: 'Filme de produto + conteúdo que vende', texto: 'Um filme que faz o seu produto ser desejado, desdobrado em Reels e cortes de anúncio para levar gente do feed até a compra.',
      pecas: ['1 filme de produto (30s e 60s)', '8 Reels', '4 cortes para anúncio', '15 Stories']},
    marca: {titulo: 'Filme institucional + série para redes', texto: 'Um filme que mostra quem você é e por que confiar em você, somado a uma série de vídeos curtos que mantém a marca na cabeça das pessoas.',
      pecas: ['1 filme institucional', '3 depoimentos de clientes', '8 Reels', 'Banco de imagens da marca']},
    evento: {titulo: 'Aftermovie + pacote de divulgação', texto: 'Teaser no dia seguinte enquanto todo mundo ainda fala do evento, aftermovie para vender a próxima edição e cortes para a pré-venda.',
      pecas: ['Teaser em 24h', '1 aftermovie', '6 cortes verticais', 'Material para pré-venda']},
    musica: {titulo: 'Videoclipe + kit de lançamento', texto: 'Um clipe com identidade visual forte e um kit de vídeos verticais para o lançamento render nas redes antes, durante e depois.',
      pecas: ['1 videoclipe', '3 teasers verticais', 'Cortes para Reels e TikTok', 'Capa e thumbnails']},
    interno: {titulo: 'Institucional + vídeos de cultura', texto: 'Vídeos que alinham o time, encantam parceiros e explicam o negócio para investidores, com motion graphics para os números.',
      pecas: ['1 filme institucional', 'Vídeo de onboarding', 'Depoimentos do time', 'Motion para dados e resultados']},
  };
  // ajustes finos por tipo de negócio
  const AJUSTES = {
    casa: {vender: {titulo: 'Filme do espaço + conteúdo de agenda', texto: 'Um filme que faz as pessoas quererem estar no seu espaço, mais Reels de agenda, pratos e noites para encher a casa toda semana.', pecas: ['1 filme do espaço', '8 Reels de agenda e pratos', '4 cortes para anúncio', 'Cobertura de 1 noite']}},
    artista: {musica: {titulo: 'Videoclipe ou live set + kit de lançamento'}, evento: {titulo: 'Live set + aftermovie da sua noite'}},
    produtor: {marca: {titulo: 'Aftermovies + presença da sua marca de eventos'}},
  };
  const NOMES_BARRAS = {qualidade: 'Qualidade', frequencia: 'Frequência', estrategia: 'Estratégia', alcance: 'Alcance'};
  const BASE = {
    nada: {qualidade: 15, frequencia: 10, estrategia: 15},
    celular: {qualidade: 25, frequencia: 45, estrategia: 20},
    constante: {qualidade: 40, frequencia: 75, estrategia: 35},
    produtora: {qualidade: 72, frequencia: 45, estrategia: 50},
  };
  const DICAS = {
    qualidade: 'A imagem está abaixo do que a sua marca entrega de verdade. Vídeo amador faz o cliente achar que o serviço também é.',
    frequencia: 'Você some do feed por períodos longos. Sem constância, o algoritmo e o público esquecem de você.',
    estrategia: 'O conteúdo existe, mas não tem um objetivo claro por trás. Cada vídeo precisa levar a um próximo passo.',
    alcance: 'Você está em poucos canais. O mesmo material, bem cortado, pode estar em muito mais lugares.',
  };

  const quiz = $('#quiz');
  const body = $('#quiz-body');
  const bar = $('#quiz-bar');
  const count = $('#quiz-count');
  let respostas = {};
  let passo = 0;
  let origem = 'desconhecida';
  let iniciou = false;

  function abrirQuiz(preset, from) {
    respostas = {}; passo = 0; origem = from || 'desconhecida'; iniciou = false;
    if (preset) { respostas.objetivo = preset; passo = 1; }
    quiz.showModal();
    document.body.style.overflow = 'hidden';
    track('diagnostico_aberto', {origem, preset: preset || ''});
    render();
  }
  $$('[data-open-quiz]').forEach((b) => b.addEventListener('click', () => abrirQuiz(b.dataset.preset, b.dataset.origem || (b.dataset.preset ? 'atalho_objetivo' : ''))));
  $('.quiz__close').addEventListener('click', () => quiz.close());
  quiz.addEventListener('close', () => { document.body.style.overflow = ''; if (passo < PERGUNTAS.length) track('diagnostico_abandonado', {passo: passo + 1}); });

  function render(back = false) {
    const total = PERGUNTAS.length;
    bar.style.width = `${(Math.min(passo, total) / total) * 100}%`;
    count.textContent = passo < total ? `${passo + 1}/${total}` : '✓';
    if (passo >= total) return analisar();
    const P = PERGUNTAS[passo];
    const sel = respostas[P.id] || (P.multi ? [] : null);
    body.innerHTML = `
      <div class="q ${back ? 'is-back' : ''}">
        <p class="q__step">Pergunta ${passo + 1} de ${total}</p>
        <h2 id="q-title">${P.q}</h2>
        <p class="q__hint">${P.hint}</p>
        <div class="q__opts" role="group" aria-labelledby="q-title">
          ${P.opts.map((o, i) => `<button class="q__opt" data-v="${o.v}" aria-pressed="${P.multi ? sel.includes(o.v) : sel === o.v}">
            <kbd>${i + 1}</kbd><span>${o.l}${o.s ? `<small>${o.s}</small>` : ''}</span></button>`).join('')}
        </div>
        <div class="q__nav">
          ${passo > 0 ? '<button class="q__back">← Voltar</button>' : '<span></span>'}
          ${P.multi ? `<button class="btn q__next" ${sel.length ? '' : 'disabled'}>Continuar →</button>` : ''}
        </div>
      </div>`;
    $$('.q__opt', body).forEach((b) => b.addEventListener('click', () => escolher(P, b.dataset.v, b)));
    const backBtn = $('.q__back', body);
    if (backBtn) backBtn.addEventListener('click', () => { passo--; render(true); });
    const next = $('.q__next', body);
    if (next) next.addEventListener('click', avancar);
    const first = $('.q__opt', body);
    if (first) first.focus({preventScroll: true});
  }

  function escolher(P, v, btn) {
    if (!iniciou) { iniciou = true; track('diagnostico_inicio', {origem}); }
    if (P.multi) {
      const arr = respostas[P.id] || (respostas[P.id] = []);
      const i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      btn.setAttribute('aria-pressed', i < 0);
      $('.q__next', body).disabled = arr.length === 0;
    } else {
      respostas[P.id] = v;
      $$('.q__opt', body).forEach((b) => b.setAttribute('aria-pressed', b === btn));
      setTimeout(avancar, reduceMotion ? 0 : 260);
    }
  }
  function avancar() {
    track('diagnostico_passo', {passo: passo + 1, pergunta: PERGUNTAS[passo].id});
    passo++; render();
  }

  // atalhos de teclado: 1-6 escolhem, Enter continua
  quiz.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || passo >= PERGUNTAS.length) return;
    const n = parseInt(e.key, 10);
    const opts = $$('.q__opt', body);
    if (n >= 1 && n <= opts.length) { e.preventDefault(); opts[n - 1].click(); }
    if (e.key === 'Enter') { const nx = $('.q__next', body); if (nx && !nx.disabled) { e.preventDefault(); nx.click(); } }
  });

  function analisar() {
    body.innerHTML = `<div class="analyzing" role="status">
      <div class="analyzing__ring"></div>
      <h2>Montando o seu plano…</h2>
      <ul><li>Lendo o seu objetivo</li><li>Comparando com o seu mercado</li><li>Calculando a sua nota de presença</li><li>Escolhendo as peças certas</li></ul></div>`;
    const items = $$('.analyzing li', body);
    const dt = reduceMotion ? 0 : 420;
    items.forEach((li, i) => setTimeout(() => li.classList.add('is-done'), dt * (i + 1)));
    setTimeout(mostrarResultado, dt * (items.length + 1.3));
  }

  function calcularDiagnostico() {
    const b = BASE[respostas.hoje] || BASE.celular;
    const canais = (respostas.canais || []).length;
    const barras = {...b, alcance: Math.min(90, 12 + canais * 13)};
    const nota = Math.round(Object.values(barras).reduce((a, c) => a + c, 0) / 4);
    const pior = Object.entries(barras).sort((a, c) => a[1] - c[1])[0][0];
    let rec = {...RECOMENDACOES[respostas.objetivo] || RECOMENDACOES.marca};
    const aj = (AJUSTES[respostas.negocio] || {})[respostas.objetivo];
    if (aj) rec = {...rec, ...aj};
    const urgente = respostas.prazo === 'urgente';
    const plano = urgente
      ? [['Dias 1–2', 'Briefing e roteiro aprovados'], ['Dias 3–5', 'Pré-produção: equipe, locação e cronograma'], ['Dias 6–7', 'Gravação'], ['Dias 8–13', 'Edição, color, som e motion'], ['Dias 14–15', 'Entrega de todas as peças']]
      : [['Semana 1', 'Diagnóstico completo, roteiro e plano de conteúdo'], ['Semana 2', 'Pré-produção e diária de gravação'], ['Semana 3', 'Edição, color, som e motion graphics'], ['Semana 4', 'Entrega das peças e calendário de publicação']];
    const faixa = nota < 35 ? 'Começando do zero' : nota < 55 ? 'No caminho, mas invisível' : nota < 70 ? 'Bom, mas dá para escalar' : 'Pronto para o próximo nível';
    return {barras, nota, pior, rec, plano, faixa, urgente};
  }

  let ultimo = null;
  function mostrarResultado() {
    const d = ultimo = calcularDiagnostico();
    track('diagnostico_concluido', {nota: d.nota, objetivo: respostas.objetivo, negocio: respostas.negocio, prazo: respostas.prazo, origem});
    body.innerHTML = `
      <div class="result">
        <div class="result__card">
          <div class="score">
            <div class="gauge" style="--v:0"><strong id="nota">0</strong><small>/100</small></div>
            <div><h3>${d.faixa}</h3><p>Sua nota de presença audiovisual hoje.</p></div>
          </div>
          <div class="bars">
            ${Object.entries(d.barras).map(([k, v]) => `<div class="bar__row">${NOMES_BARRAS[k]}<i><b class="${k === d.pior ? 'low' : ''}" data-w="${v}"></b></i><span>${v}</span></div>`).join('')}
          </div>
          <p style="margin-top:20px"><strong>O que mais te segura:</strong> ${DICAS[d.pior]}</p>
        </div>
        <div class="result__card">
          <span class="result__tag">Recomendado para você</span>
          <h2>${d.rec.titulo}</h2>
          <p>${d.rec.texto}</p>
          <div class="pieces">${d.rec.pecas.map((p) => `<span>${p}</span>`).join('')}</div>
          <ol class="plan">${d.plano.map(([w, t]) => `<li><b>${w}</b>${t}</li>`).join('')}</ol>
        </div>
        <div class="result__card lead">
          <div>
            <h3>Quer esse plano<br />com valores?</h3>
            <p>Deixe seu contato e a equipe Next te chama no WhatsApp com a proposta para o seu caso.</p>
          </div>
          <form id="lead-form" novalidate>
            <input name="nome" placeholder="Seu nome" autocomplete="name" required aria-label="Seu nome" />
            <input name="whatsapp" placeholder="WhatsApp com DDD" inputmode="tel" autocomplete="tel" required aria-label="WhatsApp com DDD" />
            <input name="empresa" placeholder="Empresa, artista ou @ do Instagram" style="grid-column:1/-1" aria-label="Empresa, artista ou Instagram" />
            <button class="btn" type="submit">Receber minha proposta no WhatsApp →</button>
            <small>Sem spam. Usamos seu contato só para falar sobre este projeto.</small>
          </form>
        </div>
        <div class="redo"><button id="redo">Refazer o diagnóstico</button></div>
      </div>`;
    // animações de nota e barras
    requestAnimationFrame(() => {
      const g = $('.gauge', body);
      const t0 = performance.now();
      const anim = (now) => {
        const p = reduceMotion ? 1 : Math.min(1, (now - t0) / 1300);
        const v = Math.round(d.nota * (1 - Math.pow(1 - p, 3)));
        g.style.setProperty('--v', v); $('#nota').textContent = v;
        if (p < 1) requestAnimationFrame(anim);
      };
      requestAnimationFrame(anim);
      $$('.bar__row b', body).forEach((b) => { b.style.width = `${b.dataset.w}%`; });
    });
    $('#redo').addEventListener('click', () => { respostas = {}; passo = 0; render(); });
    $('#lead-form').addEventListener('submit', enviarLead);
    body.scrollTop = 0;
  }

  function label(id, v) {
    const P = PERGUNTAS.find((p) => p.id === id);
    const f = (x) => (P.opts.find((o) => o.v === x) || {}).l || x;
    return Array.isArray(v) ? v.map(f).join(', ') : f(v);
  }

  async function enviarLead(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const nome = form.nome.value.trim();
    const zap = form.whatsapp.value.replace(/\D/g, '');
    form.nome.classList.toggle('is-error', !nome);
    form.whatsapp.classList.toggle('is-error', zap.length < 10);
    if (!nome || zap.length < 10) { (nome ? form.whatsapp : form.nome).focus(); return; }
    const d = ultimo;
    const lead = {
      nome, whatsapp: zap, empresa: form.empresa.value.trim(),
      objetivo: label('objetivo', respostas.objetivo), negocio: label('negocio', respostas.negocio),
      video_hoje: label('hoje', respostas.hoje), canais: label('canais', respostas.canais || []), prazo: label('prazo', respostas.prazo),
      nota: d.nota, recomendacao: d.rec.titulo, dores, origem, ...utm, pagina: location.href, data: new Date().toISOString(),
    };
    track('generate_lead', {nota: d.nota, objetivo: respostas.objetivo, prazo: respostas.prazo, origem});
    if (CONFIG.leadEndpoint) {
      try { await fetch(CONFIG.leadEndpoint, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(lead), keepalive: true}); } catch (_) { /* segue para o WhatsApp mesmo assim */ }
    }
    const msg = [
      `Olá, Next Film! Fiz o diagnóstico no site e quero a proposta.`, '',
      `*Nome:* ${lead.nome}`, lead.empresa ? `*Empresa/@:* ${lead.empresa}` : null,
      `*Objetivo:* ${lead.objetivo}`, `*Perfil:* ${lead.negocio}`, `*Vídeo hoje:* ${lead.video_hoje}`,
      `*Canais:* ${lead.canais}`, `*Prazo:* ${lead.prazo}`, '',
      `*Nota de presença:* ${d.nota}/100`, `*Plano recomendado:* ${d.rec.titulo}`,
      dores.length ? `\n*Me identifiquei com:*\n- ${dores.join('\n- ')}` : null,
    ].filter((l) => l !== null).join('\n');
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    try { window.open(url, '_blank', 'noopener'); } catch (_) { /* o botão abaixo cobre */ }
    body.innerHTML = `<div class="analyzing q">
      <div class="gauge" style="--v:100;margin:0 auto 26px"><strong>✓</strong></div>
      <h2>Pronto, ${esc(nome.split(' ')[0])}!</h2>
      <p class="q__hint">Abrimos o WhatsApp com o seu diagnóstico. É só tocar em enviar que a equipe Next continua daí.</p>
      <a class="btn" href="${url}" target="_blank" rel="noopener">Não abriu? Toque aqui</a>
    </div>`;
    bar.style.width = '100%';
  }

  // ================= CTA FIXO NO CELULAR =================
  const sticky = $('#sticky');
  const hero = $('.hero');
  const finalSec = $('.final');
  if ('IntersectionObserver' in window) {
    let heroOn = true, finalOn = false;
    const upd = () => sticky.classList.toggle('is-on', !heroOn && !finalOn);
    new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; upd(); }, {threshold: .15}).observe(hero);
    new IntersectionObserver(([e]) => { finalOn = e.isIntersecting; upd(); }).observe(finalSec);
  }

  // ================= RASTREIO DE ROLAGEM E REVEAL =================
  const marcos = new Set();
  window.addEventListener('scroll', () => {
    const p = Math.round(((scrollY + innerHeight) / document.documentElement.scrollHeight) * 100);
    [25, 50, 75, 100].forEach((m) => { if (p >= m && !marcos.has(m)) { marcos.add(m); track('scroll', {percentual: m}); } });
  }, {passive: true});
  $$('[data-track]').forEach((a) => a.addEventListener('click', () => track(a.dataset.track)));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const els = $$('.pain h2, .pain__grid, .method h2, .calc__intro, .calc__box, .proof__head, .offer__card, .faq h2, .faq__list, .final h2');
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }), {rootMargin: '0px 0px -8% 0px'});
    els.forEach((el) => io.observe(el));
  }
  $('#ano').textContent = new Date().getFullYear();

  // abre direto pelo link: ...#diagnostico (útil para bio do Instagram e anúncios)
  if (location.hash === '#diagnostico') setTimeout(() => abrirQuiz(null, 'link_direto'), 400);
})();
