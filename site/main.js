/* NEXT FILM — interações do site (sem dependências) */
(() => {
  'use strict';

  const WHATSAPP = '5551998337999';
  const EMAIL = 'nextfilm.pro@gmail.com';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -------------------------------------------------------------
  // Serviços. Para editar textos, vídeos e imagens, mexa só aqui.
  // video: {yt: 'ID do YouTube'} ou {vimeo: 'ID do Vimeo'}
  // -------------------------------------------------------------
  const FRENTES = {
    marcas: {nome: 'Marcas & empresas', cor: 'var(--marcas)', track: 'V1'},
    musica: {nome: 'Artistas & música', cor: 'var(--musica)', track: 'V2'},
    eventos: {nome: 'Eventos & experiências', cor: 'var(--eventos)', track: 'V3'},
    pos: {nome: 'Pós & técnica', cor: 'var(--pos)', track: 'FX'},
  };

  const SERVICOS = [
    {
      id: 'institucional', frente: 'marcas', titulo: 'Vídeo institucional e corporativo', curto: 'Institucional',
      resumo: 'Quem você é, em poucos minutos',
      desc: 'Comunicamos a identidade, os valores e a missão da sua empresa com linguagem de cinema. Vídeos que fortalecem a imagem da marca, engajam o time e convencem clientes.',
      entregas: ['Roteiro e direção', 'Entrevistas e imagens de apoio', 'Versão completa + cortes curtos', 'Legendas e trilha licenciada'],
      ideal: 'Site, apresentações comerciais, eventos internos, onboarding e captação de investidores.',
      video: {vimeo: '745415750'}, poster: 'assets/img/proposta.webp',
    },
    {
      id: 'marca-produto', frente: 'marcas', titulo: 'Filme de marca e produto', curto: 'Marca & produto',
      resumo: 'Campanhas que dão vontade',
      desc: 'Filmes publicitários e de produto com estética de campanha: luz desenhada, direção de arte e ritmo pensados para fazer o seu produto ser desejado.',
      entregas: ['Conceito criativo', 'Still e vídeo na mesma diária', 'Versões 15s, 30s e 60s', 'Formatos para anúncio'],
      ideal: 'Lançamentos, e-commerce, mídia paga e campanhas sazonais.',
      video: null, poster: 'assets/img/proposta.webp',
    },
    {
      id: 'redes-sociais', frente: 'marcas', titulo: 'Conteúdo para redes sociais', curto: 'Redes sociais',
      resumo: 'Reels, Stories e Shorts',
      desc: 'Conteúdo vertical feito para prender nos primeiros segundos. Planejamos, gravamos em lote e editamos com ritmo de rede social, sem perder o acabamento de produtora.',
      entregas: ['Pauta e roteiro dos vídeos', 'Diárias de gravação em lote', 'Edição com legendas dinâmicas', 'Pacotes mensais'],
      ideal: 'Marcas que precisam de constância no Instagram, TikTok e YouTube Shorts.',
      video: null, poster: 'assets/img/pista.webp',
    },
    {
      id: 'depoimentos', frente: 'marcas', titulo: 'Depoimentos de clientes', curto: 'Depoimentos',
      resumo: 'Prova social que vende',
      desc: 'Nada convence mais do que um cliente satisfeito. Conduzimos a entrevista para tirar histórias reais e naturais, com luz e áudio de qualidade.',
      entregas: ['Roteiro de perguntas', 'Captação com 2 câmeras', 'Depoimento completo + cortes', 'Versões para anúncio'],
      ideal: 'Páginas de venda, anúncios, apresentações comerciais e cases.',
      video: null, poster: 'assets/img/dj-mvuka.webp',
    },
    {
      id: 'videoclipes', frente: 'musica', titulo: 'Videoclipes', curto: 'Videoclipe',
      resumo: 'Sua música em imagem',
      desc: 'Damos vida à sua música com narrativas visuais criativas. Trabalhamos lado a lado com o artista, da ideia ao lançamento, para amplificar a mensagem da canção.',
      entregas: ['Conceito e roteiro', 'Direção e direção de fotografia', 'Color grading de cinema', 'Teasers verticais para divulgação'],
      ideal: 'Lançamentos de single, EP e álbum, e artistas construindo identidade visual.',
      video: {yt: 'pL2cCzqGG7g'}, poster: 'assets/img/proposta.webp',
    },
    {
      id: 'live-set', frente: 'musica', titulo: 'Live sets', curto: 'Live set',
      resumo: 'O set de DJ filmado como show',
      desc: 'Gravamos o seu set com várias câmeras, luz e áudio direto da mesa. O resultado é um vídeo de performance com cara de festival, pronto para YouTube e redes.',
      entregas: ['Multicâmera com operadores', 'Áudio direto da mesa', 'Set completo + cortes', 'Thumbnail e teaser'],
      ideal: 'DJs, produtores musicais, selos e clubes.',
      video: {yt: '64BYyJghiJ4'}, poster: 'assets/img/dj-mvuka.webp',
    },
    {
      id: 'aftermovies', frente: 'eventos', titulo: 'Aftermovies', curto: 'Aftermovie',
      resumo: 'A noite inteira em minutos',
      desc: 'Capturamos a essência do seu evento e transformamos em um filme que faz o público reviver a energia da noite e já querer a próxima edição.',
      entregas: ['Captação durante o evento', 'Aftermovie completo', 'Teaser para o dia seguinte', 'Cortes verticais para redes'],
      ideal: 'Festas, festivais, shows e eventos de marca.',
      video: {yt: 'hp4Fb8_gtKE'}, poster: 'assets/img/pista.webp',
    },
    {
      id: 'cobertura', frente: 'eventos', titulo: 'Cobertura de eventos', curto: 'Cobertura',
      resumo: 'Corporativos, congressos e lançamentos',
      desc: 'Registro completo do seu evento: palestras, bastidores, entrevistas e clima. Material para divulgar, prestar contas a patrocinadores e vender a próxima edição.',
      entregas: ['Equipe de vídeo e foto', 'Palestras gravadas na íntegra', 'Vídeo resumo', 'Entrega expressa no mesmo dia'],
      ideal: 'Congressos, feiras, convenções, lançamentos e eventos corporativos.',
      video: {vimeo: '1084853486'}, poster: 'assets/img/dj-mvuka.webp',
    },
    {
      id: 'transmissao', frente: 'eventos', titulo: 'Transmissão ao vivo', curto: 'Ao vivo',
      resumo: 'Live streaming multicâmera',
      desc: 'Soluções completas para transmitir eventos, conferências, shows e lançamentos com estabilidade e qualidade, levando a experiência para quem está em qualquer lugar.',
      entregas: ['Switcher multicâmera', 'Grafismos e lettering ao vivo', 'YouTube, Instagram ou plataforma própria', 'Gravação para uso posterior'],
      ideal: 'Shows, conferências, cultos, webinars e lançamentos.',
      video: {yt: '64BYyJghiJ4'}, poster: 'assets/img/pista.webp',
    },
    {
      id: 'animacao', frente: 'pos', titulo: 'Animação 2D/3D e motion graphics', curto: 'Motion',
      resumo: 'Explicar o complexo de forma simples',
      desc: 'Animações para explicar conceitos, apresentar produtos ou contar histórias de forma dinâmica. Em 2D ou 3D, o motion dá o diferencial visual que prende a atenção.',
      entregas: ['Roteiro e storyboard', 'Ilustração e animação 2D/3D', 'Vinhetas e aberturas', 'Grafismos para vídeos'],
      ideal: 'Explainers, apps e tecnologia, vinhetas de marca e anúncios.',
      video: null, poster: 'assets/img/proposta.webp',
    },
    {
      id: 'edicao-color', frente: 'pos', titulo: 'Edição, color e som', curto: 'Edição & color',
      resumo: 'Pós-produção para o seu material',
      desc: 'Já tem as imagens? Cuidamos da montagem, do color grading e do tratamento de áudio para dar ao seu material um acabamento de cinema.',
      entregas: ['Montagem e ritmo', 'Color grading', 'Mixagem e limpeza de áudio', 'Versões para cada plataforma'],
      ideal: 'Agências, criadores de conteúdo e marcas com captação própria.',
      video: null, poster: 'assets/img/dj-mvuka.webp',
    },
    {
      id: 'drone', frente: 'pos', titulo: 'Drone e captação 4K', curto: 'Drone & 4K',
      resumo: 'Imagens aéreas e de alta resolução',
      desc: 'Imagens aéreas que mostram a escala do seu evento, empreendimento ou paisagem, combinadas com captação em 4K para máxima qualidade em qualquer tela.',
      entregas: ['Voos com piloto habilitado', 'Captação em 4K', 'Imagens para banco da marca', 'Integração com os outros serviços'],
      ideal: 'Imobiliário, turismo, eventos ao ar livre e institucionais.',
      video: null, poster: 'assets/img/pista.webp',
    },
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');

  const embedUrl = (video, {autoplay = true, muted = false, bg = false} = {}) => {
    if (!video) return null;
    if (video.yt) {
      const p = new URLSearchParams({autoplay: autoplay ? 1 : 0, mute: muted ? 1 : 0, rel: 0, modestbranding: 1, playsinline: 1});
      if (bg) { p.set('controls', 0); p.set('loop', 1); p.set('playlist', video.yt); }
      return `https://www.youtube-nocookie.com/embed/${video.yt}?${p}`;
    }
    if (video.vimeo) {
      const p = new URLSearchParams({autoplay: autoplay ? 1 : 0, muted: muted ? 1 : 0, title: 0, byline: 0, portrait: 0});
      if (bg) p.set('background', 1);
      return `https://player.vimeo.com/video/${video.vimeo}?${p}`;
    }
    return null;
  };
  const iframe = (src, title) => {
    const f = document.createElement('iframe');
    f.src = src; f.title = title; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    return f;
  };

  // ---------- header ----------
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, {passive: true});

  const burger = $('.nav__burger');
  const menu = $('#menu-mobile');
  const toggleMenu = (open) => {
    burger.setAttribute('aria-expanded', open); menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

  // ---------- hero: vídeo de fundo + timecode ----------
  const heroVideo = $('.hero__video');
  if (heroVideo && !reduceMotion && window.innerWidth > 600) {
    const f = iframe(embedUrl({yt: heroVideo.dataset.yt}, {muted: true, bg: true}), 'Showreel Next Film');
    f.addEventListener('load', () => setTimeout(() => heroVideo.classList.add('is-ready'), 1200));
    heroVideo.appendChild(f);
  }
  const tc = $('#timecode');
  const start = performance.now();
  const tick = (now) => {
    const t = (now - start) / 1000;
    const f = Math.floor((t * 24) % 24), s = Math.floor(t % 60), m = Math.floor((t / 60) % 60), h = Math.floor(t / 3600);
    tc.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // ---------- marquee: duplica para loop contínuo ----------
  const track = $('.marquee__track');
  track.innerHTML += track.innerHTML;
  $$('img', track).slice(track.children.length / 2).forEach((img) => { img.alt = ''; img.setAttribute('aria-hidden', 'true'); });

  // ---------- serviços: bin + monitor + timeline ----------
  const bin = $('#bin');
  const monitor = $('.monitor');
  const screen = $('.monitor__screen');
  const poster = $('.monitor__poster');
  const player = $('.monitor__player');
  const playBtn = $('.monitor__play');
  let atual = 0;
  let filtro = 'todos';

  SERVICOS.forEach((s, i) => {
    const li = document.createElement('li');
    li.className = 'bin__item'; li.dataset.frente = s.frente;
    li.innerHTML = `<button type="button" style="--c:${FRENTES[s.frente].cor}">
        <span class="n">${pad(i + 1)}</span>
        <span class="t">${s.titulo}<small>${s.resumo}</small></span>
        <span class="tag" aria-hidden="true"></span>
      </button>`;
    li.querySelector('button').addEventListener('click', () => {
      select(i);
      if (window.innerWidth <= 1080) monitor.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'start'});
    });
    bin.appendChild(li);
  });

  // timeline: cada frente numa trilha, clipes posicionados em sequência
  const tracks = $('#tracks');
  const ruler = $('#ruler');
  for (let i = 0; i < 8; i++) ruler.insertAdjacentHTML('beforeend', `<span>00:0${i}:00</span>`);
  const slot = 100 / SERVICOS.length;
  Object.entries(FRENTES).forEach(([key, fr]) => {
    const row = document.createElement('div');
    row.className = 'track';
    row.innerHTML = `<span class="track__label">${fr.track}</span><div class="track__lane"></div>`;
    const lane = row.querySelector('.track__lane');
    SERVICOS.forEach((s, i) => {
      if (s.frente !== key) return;
      const b = document.createElement('button');
      b.className = 'clip'; b.type = 'button'; b.tabIndex = -1;
      b.style.cssText = `--c:${fr.cor};left:calc(${i * slot}% + 2px);width:calc(${slot}% - 4px)`;
      b.textContent = s.curto; b.dataset.i = i;
      b.addEventListener('click', () => select(i));
      lane.appendChild(b);
    });
    tracks.appendChild(row);
  });
  tracks.insertAdjacentHTML('beforeend', '<div class="track track--audio"><span class="track__label">A1</span><div class="track__lane"></div></div>');
  const playhead = $('#playhead');

  function stopPlayer() {
    player.innerHTML = ''; playBtn.hidden = false; poster.style.opacity = 1;
  }

  function select(i, {animate = true} = {}) {
    atual = i;
    const s = SERVICOS[i];
    const fr = FRENTES[s.frente];
    stopPlayer();
    monitor.style.setProperty('--c', fr.cor);
    poster.src = s.video && s.video.yt ? `https://i.ytimg.com/vi/${s.video.yt}/maxresdefault.jpg` : s.poster;
    poster.onerror = () => { poster.onerror = null; poster.src = s.poster; };
    playBtn.hidden = !s.video;
    $('.monitor__clip').textContent = `CLIP ${pad(i + 1)} · ${fr.track}`;
    $('.monitor__tc').textContent = `00:0${Math.floor(i / 2)}:${pad((i % 2) * 30)}:00`;
    $('.monitor__frente').textContent = fr.nome;
    $('.monitor__title').textContent = s.titulo;
    $('.monitor__desc').textContent = s.desc;
    $('.monitor__entregas').innerHTML = s.entregas.map((e) => `<li>${e}</li>`).join('');
    $('.monitor__ideal').textContent = s.ideal;
    $('.monitor__cta').dataset.servico = s.id;

    $$('.bin__item button').forEach((b, j) => b.setAttribute('aria-current', j === i));
    $$('.clip').forEach((c) => c.classList.toggle('is-on', +c.dataset.i === i));
    playhead.style.left = `calc(56px + (100% - 56px) * ${(i + 0.5) / SERVICOS.length})`;
    if (animate && !reduceMotion) {
      monitor.classList.remove('is-switching'); void monitor.offsetWidth; monitor.classList.add('is-switching');
    }
    if (history.replaceState && animate) history.replaceState(null, '', `#${s.id}`);
  }

  playBtn.addEventListener('click', () => {
    const s = SERVICOS[atual];
    const src = embedUrl(s.video);
    if (!src) return;
    player.appendChild(iframe(src, s.titulo));
    playBtn.hidden = true; poster.style.opacity = 0;
  });

  // filtro por perfil
  $$('.audience button').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtro = btn.dataset.filter;
      $$('.audience button').forEach((b) => b.setAttribute('aria-selected', b === btn));
      $$('.bin__item').forEach((li) => li.classList.toggle('is-dim', filtro !== 'todos' && li.dataset.frente !== filtro));
      $$('.clip').forEach((c) => c.classList.toggle('is-dim', filtro !== 'todos' && SERVICOS[+c.dataset.i].frente !== filtro));
      if (filtro !== 'todos' && SERVICOS[atual].frente !== filtro) select(SERVICOS.findIndex((s) => s.frente === filtro));
    });
  });

  // "Quero esse serviço" pré-marca no briefing
  $('.monitor__cta').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.servico;
    const box = $(`#brief-servicos input[value="${SERVICOS.find((s) => s.id === id).titulo}"]`);
    if (box) box.checked = true;
    const perfil = {marcas: 'Marca / empresa', musica: 'Artista / música', eventos: 'Evento / festa'}[SERVICOS[atual].frente];
    if (perfil) $(`input[name="perfil"][value="${perfil}"]`).checked = true;
  });

  const fromHash = SERVICOS.findIndex((s) => `#${s.id}` === location.hash);
  select(fromHash >= 0 ? fromHash : 0, {animate: false});
  if (fromHash >= 0) setTimeout(() => $('#servicos').scrollIntoView(), 50);

  // ---------- trabalhos + lightbox ----------
  const lb = $('#lightbox');
  const lbFrame = $('.lightbox__frame');
  $$('.work').forEach((w) => {
    const id = w.dataset.yt;
    w.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg), url(${w.dataset.fallback})`;
    w.insertAdjacentHTML('afterbegin', '<span class="play-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>');
    w.setAttribute('aria-label', `Assistir: ${w.textContent.trim()}`);
    w.addEventListener('click', () => {
      lbFrame.innerHTML = '';
      lbFrame.appendChild(iframe(embedUrl({yt: id}), w.querySelector('.work__title').textContent));
      lb.showModal();
    });
  });
  const closeLb = () => { lb.close(); };
  $('.lightbox__close').addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  lb.addEventListener('close', () => { lbFrame.innerHTML = ''; });

  // ---------- briefing -> WhatsApp ----------
  const briefServ = $('#brief-servicos');
  SERVICOS.forEach((s) => {
    briefServ.insertAdjacentHTML('beforeend', `<label><input type="checkbox" name="servicos" value="${s.titulo}" /><span>${s.curto}</span></label>`);
  });
  $('#footer-servicos').innerHTML = SERVICOS.slice(0, 7).map((s) => `<li><a href="#${s.id}">${s.titulo}</a></li>`).join('');
  $$('#footer-servicos a').forEach((a) => a.addEventListener('click', () => {
    select(SERVICOS.findIndex((s) => `#${s.id}` === a.getAttribute('href')));
  }));

  const form = $('#brief');
  const montaMensagem = () => {
    const d = new FormData(form);
    const servicos = d.getAll('servicos');
    const linhas = [
      `Olá, Next Film! Quero fazer um orçamento.`,
      '',
      d.get('nome') ? `*Nome:* ${d.get('nome')}` : null,
      d.get('projeto') ? `*Projeto:* ${d.get('projeto')}` : null,
      `*Perfil:* ${d.get('perfil')}`,
      `*Serviços:* ${servicos.length ? servicos.join(', ') : 'Ainda não sei, quero ajuda para definir'}`,
      `*Prazo:* ${d.get('prazo')}`,
      d.get('cidade') ? `*Cidade:* ${d.get('cidade')}` : null,
      d.get('ideia') ? `\n*Ideia:* ${d.get('ideia')}` : null,
    ];
    return linhas.filter((l) => l !== null).join('\n');
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(montaMensagem())}`, '_blank', 'noopener');
  });
  $('#brief-email').addEventListener('click', (e) => {
    e.currentTarget.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Orçamento — site Next Film')}&body=${encodeURIComponent(montaMensagem().replace(/\*/g, ''))}`;
  });

  // ---------- reveal on scroll ----------
  const revealables = $$('.section-head, .suite, .timeline, .step, .formats, .work, .about__img, .about__text, .quote__intro, .brief, .join');
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealables.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), {rootMargin: '0px 0px -8% 0px'});
    revealables.forEach((el, i) => { el.style.transitionDelay = el.classList.contains('step') || el.classList.contains('work') ? `${(i % 5) * 70}ms` : ''; io.observe(el); });
  }

  $('#ano').textContent = new Date().getFullYear();
})();
