/* NEXT FILM — site institucional: efeitos de rolagem e interações (sem dependências) */
{
  const WHATSAPP = '5551998337999';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (p, a, b) => clamp((p - a) / (b - a));
  const vh = () => innerHeight;
  const progress = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - vh())); };

  // ---------- contagem de abertura 3-2-1 ----------
  const leader = $('#leader');
  const seen = (() => { try { return sessionStorage.getItem('next-leader'); } catch (_) { return null; } })();
  if (reduce || seen) leader.classList.add('is-done');
  else {
    const n = $('#leader-n'); const sweep = $('.leader__sweep'); const t0 = performance.now();
    const step = (now) => {
      const t = (now - t0) / 1000; const k = Math.floor(t / 0.5);
      if (k >= 3) { leader.classList.add('is-done'); try { sessionStorage.setItem('next-leader', '1'); } catch (_) {} return; }
      n.textContent = 3 - k; sweep.style.setProperty('--a', `${((t % 0.5) / 0.5) * 360}deg`);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    leader.addEventListener('click', () => leader.classList.add('is-done'));
  }

  // ---------- 1. NEXT vira janela ----------
  const intro = $('.intro');
  const svg = $('#mask');
  const word = $('#word');
  const media = $('.intro__media');
  const top = $('.intro__top'), bottom = $('.intro__bottom'), after = $('.intro__after');
  let origin = '50% 50%';
  function layoutWord() {
    const w = innerWidth, h = vh();
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    word.setAttribute('font-size', Math.min(w * 0.43, h * 0.78));
    word.setAttribute('x', w / 2); word.setAttribute('y', h / 2);
    try {
      const x = word.getExtentOfChar(2); // a letra X
      origin = `${x.x + x.width * 0.5}px ${x.y + x.height * 0.52}px`;
    } catch (_) { origin = '58% 50%'; }
    svg.style.transformOrigin = origin;
  }
  const yt = $('.intro__video');
  if (yt && !reduce && innerWidth > 700) {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${yt.dataset.yt}?autoplay=1&mute=1&controls=0&loop=1&playlist=${yt.dataset.yt}&playsinline=1&rel=0&modestbranding=1`;
    f.title = 'Showreel Next Film'; f.allow = 'autoplay'; f.tabIndex = -1;
    f.addEventListener('load', () => setTimeout(() => yt.classList.add('is-ready'), 1200));
    yt.appendChild(f);
  }

  // ---------- 2. manifesto: palavra por palavra ----------
  const man = $('#manifesto');
  man.innerHTML = man.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span> `).join('');
  const words = $$('.w', man);

  // ---------- 3. cartões empilhados ----------
  const sols = $$('.sol');
  sols.forEach((s, i) => s.style.setProperty('--i', i));

  // ---------- 4. faixa horizontal ----------
  const reel = $('.reel');
  const track = $('#reel-track');
  const reelBar = $('#reel-bar');
  let reelDist = 0;
  function layoutReel() {
    reelDist = Math.max(0, track.scrollWidth - innerWidth);
    reel.style.height = `${vh() + reelDist}px`;
  }
  $$('.shot[data-img]').forEach((s) => {
    s.style.backgroundImage = `url(https://i.ytimg.com/vi/${s.dataset.yt}/hqdefault.jpg), url(${s.dataset.img})`;
    s.setAttribute('aria-label', `Assistir: ${s.textContent.trim()}`);
  });

  // ---------- header ----------
  const hd = $('#hd');

  // ---------- laço de rolagem ----------
  let ticking = false;
  function frame() {
    ticking = false;
    // intro
    const p = reduce ? 1 : progress(intro);
    const z = 1 + Math.pow(range(p, 0.05, 0.72), 2.6) * 70;
    svg.style.transform = `scale(${z})`;
    svg.style.opacity = p > 0.74 ? 0 : 1;
    media.style.setProperty('--z', (1.25 - range(p, 0, 0.8) * 0.25).toFixed(3));
    media.style.setProperty('--shade', (range(p, 0.6, 0.85) * 0.45).toFixed(2));
    const fade = 1 - range(p, 0, 0.15);
    top.style.opacity = fade; bottom.style.opacity = fade;
    const a = range(p, 0.7, 0.9);
    after.style.opacity = a; after.style.transform = `translateY(${(1 - a) * 30}px)`;

    // manifesto
    const r = man.getBoundingClientRect();
    const mp = clamp((vh() * 0.85 - r.top) / (r.height + vh() * 0.35));
    const lit = Math.round(mp * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));

    // cartões: o de baixo encolhe quando o próximo cobre
    sols.forEach((s, i) => {
      const next = sols[i + 1];
      if (!next || innerWidth <= 640) { s.style.setProperty('--s', 1); return; }
      const nr = next.getBoundingClientRect(); const sr = s.getBoundingClientRect();
      const cover = clamp((sr.bottom - nr.top) / sr.height);
      s.style.setProperty('--s', (1 - cover * 0.06).toFixed(3));
    });

    // faixa horizontal
    const rp = progress(reel);
    track.style.transform = `translateX(${-rp * reelDist}px)`;
    reelBar.style.width = `${rp * 100}%`;

    // header: escuro sobre a imagem, sólido depois
    const ib = intro.getBoundingClientRect().bottom;
    const overImage = p > 0.18 && ib > 70;
    const overReel = (() => { const rr = reel.getBoundingClientRect(); return rr.top < 70 && rr.bottom > 70; })();
    hd.classList.toggle('is-dark', overImage || overReel);
    hd.classList.toggle('is-solid', ib <= 70 && !overReel);
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, {passive: true});
  addEventListener('resize', () => { layoutWord(); layoutReel(); onScroll(); });
  document.fonts && document.fonts.ready.then(() => { layoutWord(); layoutReel(); frame(); });
  layoutWord(); layoutReel(); frame();

  // ---------- cursor "Play" ----------
  const cur = $('#cursor');
  if (matchMedia('(pointer: fine)').matches && !reduce) {
    addEventListener('pointermove', (e) => {
      cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cur.classList.add('is-on');
      cur.classList.toggle('is-play', !!e.target.closest('.shot[data-yt]'));
    }, {passive: true});
    document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
  }

  // ---------- vídeos ----------
  const lb = $('#lb'); const lbf = $('.lb__frame');
  $$('.shot[data-yt]').forEach((s) => s.addEventListener('click', () => {
    lbf.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${s.dataset.yt}?autoplay=1&rel=0&modestbranding=1" title="Vídeo Next Film" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    lb.showModal();
  }));
  $('.lb__x').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('close', () => { lbf.innerHTML = ''; });

  // ---------- contato: escolha da solução monta a mensagem ----------
  const wa = $('#wa');
  const picks = $$('#pick button');
  const setPick = (name) => {
    picks.forEach((b) => b.setAttribute('aria-pressed', b.textContent === name));
    const msg = name && name !== 'Ainda não sei'
      ? `Olá, Next Film! Vi o site e quero conversar sobre a solução ${name}.`
      : 'Olá, Next Film! Vi o site e quero entender qual solução faz sentido para mim.';
    wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  };
  picks.forEach((b) => b.addEventListener('click', () => setPick(b.textContent)));
  $$('.sol__cta').forEach((a) => a.addEventListener('click', () => setPick(a.dataset.sol)));
  setPick(null);

  $$('.copy').forEach((b) => b.addEventListener('click', async () => {
    const small = $('small', b);
    try { await navigator.clipboard.writeText(b.dataset.copy); small.textContent = 'copiado ✓'; }
    catch (_) { small.textContent = 'selecione e copie'; }
    setTimeout(() => { small.textContent = 'copiar'; }, 2200);
  }));

  // ---------- entrada suave ----------
  if ('IntersectionObserver' in window && !reduce) {
    const els = $$('.principles article, .solutions__head, .clients h2, .clients__grid li, .contact__big, .contact__grid');
    els.forEach((el) => el.classList.add('rv'));
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {rootMargin: '0px 0px -8% 0px'});
    els.forEach((el, i) => { if (el.tagName === 'LI') el.style.transitionDelay = `${(i % 6) * 50}ms`; io.observe(el); });
  }
  $('#ano').textContent = new Date().getFullYear();
}
