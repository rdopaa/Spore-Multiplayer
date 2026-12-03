(() => {
  // ---- Language: Spanish / English ---------------------------------------
  // Spanish lives in the HTML; English comes from here. The choice is saved.
  const en = {
    'nav.about': 'The mod', 'nav.features': 'Features', 'nav.gallery': 'Screenshots',
    'nav.play': 'How to play', 'nav.roadmap': 'Roadmap', 'nav.faq': 'FAQ',
    'hero.badge': 'Fan-made mod · In development',
    'hero.title': 'Evolve together with your friends.',
    'hero.sub': 'Spore Multiplayer turns Spore into a shared world: servers for up to 30 players, Steam invites, parties, chat, and every cell wearing its own design.',
    'hero.cta': 'Join the community', 'hero.cta2': "See what's inside",
    'hero.chip1': 'players per server', 'hero.chip2': 'invites & P2P', 'hero.chip3': 'free & fan-made',
    'hero.shotTitle': 'SPOREMP Launcher',
    'hero.shotAlt': 'The SPOREMP launcher showing the server list',
    'hero.shotCaption': 'The server list fills itself: public planets, your friends’ planets and your local network, with ping and player count.',
    'about.eyebrow': 'The mod', 'about.title': 'A Spore you no longer play alone',
    'about.p1': 'Open SPOREMP, pick a planet from the list or create your own, choose whether your cell is a herbivore or a carnivore, and jump straight into the Cell stage. No single-player menus, no extra steps.',
    'about.p2': 'Other players swim next to you in real time, with their Steam name above them and the species they designed themselves. Form a party, talk in chat and evolve together.',
    'about.c1t': 'Herbivore or carnivore', 'about.c1': 'Pick your diet before you enter the planet.',
    'about.c2t': 'One planet, one save', 'about.c2': 'Every server keeps its own game: reopen it and everyone continues where they left off.',
    'about.c3t': 'Every stage in its place', 'about.c3': 'Everyone shares the server, but you only see players in your own stage.',
    'feat.eyebrow': 'Features', 'feat.title': 'Everything you need to play online',
    'feat.f1t': 'Automatic server list', 'feat.f1': 'Public, friends-only and LAN planets with ping and player count. No typing IP addresses.',
    'feat.f2t': 'Steam invites', 'feat.f2': 'Create a public, friends-only or private server and invite your friends through Steam.',
    'feat.f3t': 'Up to 30 players', 'feat.f3': 'Planets full of real life: tested with 30 cells swimming at once without losing performance.',
    'feat.f4t': 'Synced movement', 'feat.f4': 'See everyone glide smoothly at their real size, even with some ping.',
    'feat.f5t': 'Your own species', 'feat.f5': 'Every player shows up with their own cell design, not a generic creature.',
    'feat.f6t': 'In-game chat', 'feat.f6': 'Press Enter to type. Messages show your Steam name and fade away on their own.',
    'feat.f7t': 'Player list (TAB)', 'feat.f7': 'Hold TAB to see who is on the planet, their ping and party. One click to invite.',
    'feat.f8t': 'Parties', 'feat.f8': 'Group up with friends: party members can’t hurt each other.',
    'feat.f9t': 'No pausing online', 'feat.f9': 'The world never stops. You are protected when you spawn until you start swimming.',
    'gal.eyebrow': 'Screenshots', 'gal.title': 'What it looks like in-game today',
    'gal.sub': 'Real images from the development build, captured inside Spore.',
    'gal.g1': 'Player list with ping, parties and invites', 'gal.g2': 'Every player with their own species',
    'gal.g3': 'Chat with Steam names', 'gal.g4': 'A full planet: 30 players', 'gal.g5': 'Spawn protection, no pausing',
    'play.eyebrow': 'How to play', 'play.title': 'From zero to swimming with friends in four steps',
    'play.s1t': 'Join the Discord', 'play.s1': 'Test builds, install instructions and news are posted there.',
    'play.s2t': 'Open SPOREMP', 'play.s2': 'You need Spore installed on your PC and Steam running for invites.',
    'play.s3t': 'Pick or create a planet', 'play.s3': 'Join a server from the list or create a public, friends-only or private one.',
    'play.s4t': 'Start evolving!', 'play.s4': 'Choose herbivore or carnivore and you spawn in the Cell stage with everyone else.',
    'road.eyebrow': 'Roadmap', 'road.title': 'One stage at a time',
    'road.sub': 'The goal is all of Spore in multiplayer. We start with the Cell stage and work our way up.',
    'road.cell': 'Cell stage', 'road.live': 'In development', 'road.creature': 'Creature stage', 'road.next': 'Next',
    'road.later': 'Tribe, Civilization & Space', 'road.future': 'Later',
    'road.c1': 'Launcher, servers and Steam', 'road.c2': 'Synced movement and size', 'road.c3': 'Each player’s own species',
    'road.c4': 'Chat, TAB list and parties', 'road.c5': 'No pausing and spawn protection', 'road.c6': 'Player vs player damage',
    'road.c7': 'Progress saved per server', 'road.c8': 'Designs made in the editor',
    'road.k1': 'Shared 3D world', 'road.k2': 'Your creature from the editor, exactly as you built it', 'road.k3': 'Hunt, socialize and explore as a group',
    'road.l1': 'Each stage with its own online rules', 'road.l2': 'Players from every stage on the same server',
    'cta.eyebrow': 'Official community', 'cta.title': 'Play the test builds first',
    'cta.sub': 'Meet other players, try development builds, report bugs and help shape the mod.',
    'cta.button': 'Join the Discord', 'cta.github': 'See the project on GitHub',
    'faq.eyebrow': 'FAQ', 'faq.title': 'Quick answers',
    'faq.q1': 'What do I need to play?', 'faq.a1': 'Spore installed on your PC and Steam running. The SPOREMP launcher takes care of the rest.',
    'faq.q2': 'Is it free?', 'faq.a2': 'Yes. It is a non-profit, fan-made project.',
    'faq.q3': 'How many players fit on a server?', 'faq.a3': 'Up to 30 per planet. Play with just your friends or on public servers.',
    'faq.q4': 'Do I see players in other stages?', 'faq.a4': 'You share the server, but you only see players in your own stage. Once you evolve, you will run into them.',
    'faq.q5': 'Is my progress saved?', 'faq.a5': 'Each server keeps its own game: if the creator reopens the same planet, everyone continues where they left off. Another server starts from scratch.',
    'faq.q6': 'When is it coming out?', 'faq.a6': 'It is in active development. Tests and announcements are posted on the Discord first.',
    'footer.legal': 'Independent fan-made modification. Not affiliated with or endorsed by Electronic Arts or Maxis. Spore and its trademarks belong to their respective owners.',
    'footer.top': 'Back to top'
  };
  const meta = {
    es: { title: 'Spore Multiplayer — Evoluciona junto a tus amigos', description: document.querySelector('meta[name="description"]').content },
    en: { title: 'Spore Multiplayer — Evolve together with your friends', description: 'Spore Multiplayer: a fan-made mod that brings online play to Spore. Up to 30 players per server, Steam invites, parties, chat and your own species.' }
  };
  const es = {};
  document.querySelectorAll('[data-i18n]').forEach(el => { es[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    if (!(key in es)) es[key] = el.getAttribute(attr) || '';
  });

  function setLanguage(lang) {
    const dict = lang === 'en' ? en : es;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const text = dict[el.dataset.i18n];
      if (text !== undefined) el.textContent = text;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const [attr, key] = el.dataset.i18nAttr.split(':');
      const text = dict[key];
      if (text !== undefined) el.setAttribute(attr, text);
    });
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]').content = meta[lang].description;
    document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('sporemp-lang', lang); } catch (e) { /* private mode */ }
  }
  let saved = null;
  try { saved = localStorage.getItem('sporemp-lang'); } catch (e) { /* private mode */ }
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const initial = fromUrl === 'en' || fromUrl === 'es' ? fromUrl
    : saved || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
  setLanguage(initial);
  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));

  // ---- Header shadow once the page scrolls ---------------------------------
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Reveal on scroll ------------------------------------------------------
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    document.documentElement.classList.add('js-reveal');
  }

  // ---- Screenshot lightbox -------------------------------------------------
  const box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    const img = box.querySelector('img');
    document.querySelectorAll('.shot').forEach(shot => shot.addEventListener('click', () => {
      img.src = shot.dataset.full;
      img.alt = shot.querySelector('span').textContent;
      box.showModal();
    }));
    box.addEventListener('click', () => box.close());
  }

  // ---- Background: a quiet procedural galaxy ---------------------------------
  const canvas = document.getElementById('galaxy');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;
  function render() {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    let seed = 1908; const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const cx = w * .72, cy = h * .42, scale = Math.min(w, h) * .8;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale);
    glow.addColorStop(0, 'rgba(70,150,255,.16)'); glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      const t = rand(), a = t * 8 + Math.floor(rand() * 4) * Math.PI / 2 + (rand() - .5) * (.3 + t * .5);
      const x = Math.cos(a) * t * scale, y = Math.sin(a) * t * scale * .4;
      ctx.fillStyle = 'rgba(150,205,255,' + (.03 + rand() * .28 * (1 - t)) + ')';
      ctx.fillRect(cx + x * .87 - y * .5, cy + x * .5 + y * .87, .6 + rand() * 1.6, .6 + rand() * 1.6);
    }
    for (let i = 0; i < 360; i++) {
      ctx.fillStyle = 'rgba(224,240,255,' + (.2 + rand() * .7) + ')';
      ctx.beginPath(); ctx.arc(rand() * w, rand() * h, .3 + rand() * .95, 0, Math.PI * 2); ctx.fill();
    }
  }
  render();
  let pending; addEventListener('resize', () => { clearTimeout(pending); pending = setTimeout(render, 120); }, { passive: true });
})();
