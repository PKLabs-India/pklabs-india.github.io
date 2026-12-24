/* Connect website. All copy describes features that exist in the app today (see
   src/components/matrimony/features-guide-sheet.tsx and faq-sheet.tsx); milestones are the app's
   own list (src/data/milestones.ts). */
{
const hasGsap = !!(window.gsap && window.ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionOK = hasGsap && !reduce;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = (name) => `<span class="material-symbols-rounded" aria-hidden="true">${name}</span>`;

/* ───────────── Content ───────────── */
const MARQUEE = [
  ['verified', 'Verified profiles'], ['diversity_3', 'Community first'], ['auto_awesome', 'A reason to connect'],
  ['diamond', 'Curated Profiles'], ['edit_note', 'Personal notes'], ['bolt', 'Priority send'],
  ['casino', 'Future Sim'], ['help', 'Two Truths & a Tale'], ['lightbulb', 'Icebreakers'],
  ['play_circle', 'Highlights'], ['brightness_7', 'Zodiac compatibility'], ['stars', 'Match %'],
  ['mic', 'Voice notes'], ['timeline', 'Journey tracker'], ['flag', 'Report & block'], ['menu_book', 'Success stories'],
];

const DIFF = [
  { icon: 'diversity_3', title: 'Your community, first', text: 'Religion and caste are always respected, not treated as a nice-to-have. You see people from your own community first, then by age, height, location and more.' },
  { icon: 'forum', title: 'Both say yes, then you talk', text: 'Chat opens only when you both like each other. No messages from strangers, ever.' },
  { icon: 'auto_awesome', title: 'A reason to connect', text: 'Every profile opens with what you share — religion, community, mother tongue and more — so you know why they showed up.' },
  { icon: 'edit_note', title: 'Notes that get read', text: 'Add a personal note to your like. They read it before they decide, so you make a real first impression.' },
  { icon: 'casino', title: 'Play to know each other', text: "Future Sim asks how you'd really live together, and Two Truths & a Tale breaks the ice. Both live inside your chat." },
  { icon: 'timeline', title: 'A journey, not just a chat', text: 'Mark 21 milestones together, from your first call to the families meeting to the wedding day.' },
];

const TOUR = [
  { screen: 'discover', kicker: 'Discover', title: 'Profiles that fit, with the reason up front.',
    desc: "Swipe right to show interest, left to pass. Every profile opens with a reason to connect, and the verified badge shows who's real.",
    pills: [['verified', 'Verified badge'], ['near_me', 'Approximate distance'], ['undo', 'Go back if you change your mind'], ['bookmark', 'Shortlist for later']] },
  { screen: 'curated', kicker: 'Curated Profiles', tag: 'All 10 with Premium', title: 'Up to 10 hand-picked matches, every day.',
    desc: 'A limited daily selection ranked by real compatibility, each with a match %. Premium shows all 10; free accounts get the single best match every day.',
    pills: [['diamond', 'Fresh every day'], ['stars', 'Match %'], ['translate', 'Shared language and values']] },
  { screen: 'personal-note', kicker: 'Personal notes', title: 'Say why, before they decide.',
    desc: "Attach a short note to your like. They see it before choosing whether to like you back, so you get a real look, not just a glance.",
    pills: [['edit_note', 'Read before they decide'], ['bolt', 'Priority send puts you on top'], ['block', 'No numbers or IDs before a match']] },
  { screen: 'match', kicker: "It's a match", title: "You've both said yes.",
    desc: 'Chat unlocks only when two people like each other, so every conversation on Connect starts with both sides already interested.',
    pills: [['favorite', 'Mutual interest only'], ['celebration', 'A moment to celebrate']] },
  { screen: 'chat', kicker: 'Chat', title: 'Conversations made for getting serious.',
    desc: "Send messages, photos and voice notes, reply to anything, and share your contact details only when you're ready.",
    pills: [['mic', 'Voice notes'], ['image', 'Photos'], ['lightbulb', 'Icebreakers'], ['phone', 'Share contact when ready'], ['notifications_off', 'Mute a chat']] },
  { screen: 'future-sim', kicker: 'Future Sim', tag: 'Start with Premium', title: "Find out how you'd live together.",
    desc: "You each answer the same ten this-or-that questions about real life — lazy Sundays, in-laws, budgets — and see how often you agree. Answers unlock once you've both played.",
    pills: [['casino', 'Ten real-life questions'], ['help', 'Two Truths & a Tale'], ['lock', 'Hidden until you both play']] },
  { screen: 'journey', kicker: 'Your journey', title: 'Mark every milestone together.',
    desc: 'From your first call to the wedding day, tick off 21 milestones together. Each one shows up in your chat.',
    pills: [['timeline', '21 milestones'], ['groups', 'Both of you see it']] },
];

const ALL = [
  ['favorite', 'Likes You', 'Everyone who liked you, sorted into Interested, Shortlist, Rejected and Pending. Premium shows exactly who.'],
  ['bookmark', 'Shortlist', 'Save someone to decide on later, without liking or passing.'],
  ['bolt', 'Priority send', "Move a like you've already sent to the top of their list.", true],
  ['edit_note', 'Personal notes', 'A short message with your like, read before they decide.'],
  ['lightbulb', 'Icebreakers', 'A ready-made first line based on their profile. Edit it before you send.', true],
  ['casino', 'Future Sim', 'Ten this-or-that questions about life together. See how often you agree.', true],
  ['help', 'Two Truths & a Tale', 'Two true facts and one made up. Your match guesses the tale.', true],
  ['play_circle', 'Highlights', 'Short photo or video moments beyond your main photos.'],
  ['brightness_7', 'Zodiac compatibility', 'See how your signs line up — a lighthearted extra signal.'],
  ['stars', 'Match %', 'A compatibility score from shared religion, community, mother tongue, hobbies and more.', true],
  ['verified', 'Photo verification', 'A live selfie confirms your photos are really you and earns the verified badge.'],
  ['tune', 'Preferences & deal breakers', 'Set age, height and location, and make religion, caste or mother tongue a strict deal breaker.'],
  ['mic', 'Voice notes & photos', 'Send a voice note or a photo right inside the chat.'],
  ['phone', 'Share contact details', "Share your number with a match in one tap, when you're ready."],
  ['notifications_off', 'Mute a chat', 'Silence notifications from one conversation.'],
  ['undo', 'Go back', 'Passed on someone by mistake? Bring them back.'],
  ['pause_circle', 'Hold profile', "Take a full break. You're hidden everywhere until you return."],
  ['flag', 'Report & block', 'Removed from your deck and Likes at once, and any match ends for both of you.'],
  ['health_and_safety', 'Chatting safety tips', 'Simple guidance for talking and meeting safely.'],
  ['sms', 'Log in with OTP', 'A one-time code to your phone. No password to remember.'],
  ['menu_book', 'Success stories', 'Read how couples met on Connect, and share your own.'],
  ['timeline', 'Journey tracker', '21 milestones you mark together, shown in your chat.'],
];

const CHAPTERS = [
  { name: 'Getting to know each other',
    milestones: [
      { icon: 'favorite', label: 'Matched', desc: 'You both said yes — and chat opened', start: true },
      { icon: 'chat', label: 'Started chatting', desc: 'Began getting to know each other' },
      { icon: 'call', label: 'Exchanged phone numbers', desc: 'Moved off the app to keep talking' },
      { icon: 'videocam', label: 'First video or voice call', desc: "Heard each other's voice for the first time" },
      { icon: 'psychology', label: 'Talked about the future', desc: 'Opened up about what you both want' },
    ],
    help: { lead: 'Conversations that start with something real.', items: [
      ['forum', 'Chat only when both say yes', 'No unwanted messages from strangers.'],
      ['auto_awesome', 'A reason to connect', 'See what you have in common before you say hello.'],
      ['lightbulb', 'Icebreakers', 'A ready-made first line, based on their profile.'],
      ['casino', 'Future Sim &amp; Two Truths &amp; a Tale', 'Two games to play together inside the chat.'],
    ] } },
  { name: 'Falling for each other',
    milestones: [
      { icon: 'handshake', label: 'Met in person', desc: 'Met face to face for the first time' },
      { icon: 'restaurant', label: 'Second date', desc: "Decided the first one wasn't enough" },
      { icon: 'group', label: 'Told your friends about them', desc: 'Let your circle in on it' },
      { icon: 'groups', label: "Met each other's friends", desc: 'Widened the circle' },
      { icon: 'flight', label: 'Went on a trip together', desc: 'Travelled somewhere, just the two of you' },
    ],
    help: { lead: 'Meet with confidence.', items: [
      ['verified', 'Verified selfies', 'Real people, and every photo is reviewed.'],
      ['visibility_off', 'Your number stays private', 'Never shown on your profile.'],
      ['flag', 'Report or block anytime', "They're removed from your matches right away."],
    ] } },
  { name: 'Bringing the families in',
    milestones: [
      { icon: 'stars', label: 'Compatibility check', desc: 'Checked compatibility the traditional way' },
      { icon: 'family_restroom', label: 'Told your family about them', desc: 'Brought them into the conversation at home' },
      { icon: 'phone_in_talk', label: 'Families spoke on a call', desc: 'The two families said hello' },
      { icon: 'diversity_3', label: 'Families met in person', desc: 'Both families sat down together' },
      { icon: 'thumb_up', label: 'Received family approval', desc: 'Got the blessing to move forward' },
      { icon: 'volunteer_activism', label: 'Formal family ceremony', desc: 'Made it official between the families' },
    ],
    help: { lead: 'Made for families, not just two people.', items: [
      ['home', 'Family details on every profile', 'The things families ask about, up front.'],
      ['tune', 'Community &amp; mother tongue', 'Make them strict deal breakers if they matter to you.'],
      ['brightness_7', 'Zodiac compatibility', 'See how your signs line up — a lighthearted extra signal.'],
    ] } },
  { name: 'Forever',
    milestones: [
      { icon: 'shopping_bag', label: 'Ring shopping', desc: 'Picked out the ring together' },
      { icon: 'diamond', label: 'Engagement', desc: 'Said yes to forever' },
      { icon: 'calendar_month', label: 'Wedding date fixed', desc: 'Circled the day on the calendar' },
      { icon: 'spa', label: 'Pre-wedding rituals', desc: 'Traditional rituals before the big day' },
      { icon: 'music_note', label: 'Pre-wedding celebration', desc: 'Music and celebration the night before' },
      { icon: 'celebration', label: 'Married', desc: 'Tied the knot', final: true },
    ],
    help: { lead: 'Every step, remembered.', items: [
      ['timeline', 'Your journey tracker', 'Mark each milestone — you both see it, and it shows in your chat.'],
      ['favorite', 'Submit a success story', 'Tell other couples how you met on Connect.'],
    ] } },
];
const TOTAL = CHAPTERS.reduce((n, c) => n + c.milestones.filter((m) => !m.start).length, 0); // 21

/* ───────────── Build ───────────── */
const pill = ([i, t]) => `<span>${icon(i)}${t}</span>`;
const marqueeHalf = (list) => list.map(pill).join('');
$$('.marquee-track').forEach((track, k) => {
  const list = k === 0 ? MARQUEE : [...MARQUEE].reverse();
  track.innerHTML = marqueeHalf(list) + marqueeHalf(list);
});

$('#diff-grid').innerHTML = DIFF.map((d) => `
  <article class="diff">
    <span class="diff-icon">${icon(d.icon)}</span>
    <h3>${d.title}</h3><p>${d.text}</p>
    <span class="material-symbols-rounded ghost" aria-hidden="true">${d.icon}</span>
  </article>`).join('');

$('#tour-screens').innerHTML = TOUR.map((s, i) => `<img src="img/screens/${s.screen}.jpg" alt="" width="660" height="1436" class="${i === 0 ? 'on' : ''}"${i ? ' loading="lazy"' : ''}>`).join('');
$('#tour-dots').innerHTML = TOUR.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('');
$('#tour-steps').innerHTML = TOUR.map((s, i) => `
  <li class="tour-step" data-i="${i}">
    <p class="step-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
    <p class="step-kicker"><span class="eyebrow" style="margin:0">${s.kicker}</span>${s.tag ? `<span class="tag">${s.tag}</span>` : ''}</p>
    <h3>${s.title}</h3>
    <p class="desc">${s.desc}</p>
    <ul class="pills">${s.pills.map(([i2, t]) => `<li>${icon(i2)}${t}</li>`).join('')}</ul>
    <div class="phone step-phone" aria-hidden="true"><img src="img/screens/${s.screen}.jpg" alt="" width="660" height="1436" loading="lazy"></div>
  </li>`).join('');

$('#all-grid').innerHTML = ALL.map(([i, t, d, prem]) => `
  <article class="feat">
    <div class="feat-top"><span class="feat-icon">${icon(i)}</span>${prem ? '<span class="tag">Premium</span>' : ''}</div>
    <h3>${t}</h3><p>${d}</p>
  </article>`).join('');

const list = $('#milestones');
let n = 0;
CHAPTERS.forEach((chapter, ci) => {
  list.insertAdjacentHTML('beforeend', `<li class="chapter reveal"><p class="chapter-num">Chapter ${ci + 1}</p><p class="chapter-name">${chapter.name}</p></li>`);
  chapter.milestones.forEach((m) => {
    if (!m.start) n += 1;
    const num = m.start ? 'Where it begins' : `Milestone ${String(n).padStart(2, '0')}`;
    list.insertAdjacentHTML('beforeend', `
      <li class="ms${m.start ? ' is-start' : ''}${m.final ? ' is-final' : ''}" data-n="${m.start ? 0 : n}" data-chapter="${ci + 1}" data-name="${chapter.name}">
        <span class="dot">${icon(m.icon)}</span>
        <div class="ms-card"><p class="ms-num">${num}</p><p class="ms-label">${m.label}</p><p class="ms-desc">${m.desc}</p></div>
      </li>`);
  });
  list.insertAdjacentHTML('beforeend', `
    <li class="help reveal">
      <p class="help-title">How Connect helps</p>
      <p class="help-lead">${chapter.help.lead}</p>
      <ul>${chapter.help.items.map(([i, t, d]) => `<li>${icon(i)}<span><b>${t}</b><span class="t">${d}</span></span></li>`).join('')}</ul>
    </li>`);
});

/* Split the statement into words for the scroll-scrubbed read-along. */
const statement = $('.statement');
statement.innerHTML = statement.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');

/* ───────────── Journey rail ───────────── */
const railNum = $('.rail-count-num');
let shownCount = -1;
function updateRail() {
  const on = $$('.ms.is-on');
  const last = on[on.length - 1];
  const count = last ? Number(last.dataset.n) : 0;
  if (count !== shownCount) {
    shownCount = count;
    railNum.textContent = String(count);
    if (motionOK) gsap.fromTo(railNum, { yPercent: 35, opacity: 0.2 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
  }
  $('.rail-bar-fill').style.width = `${(count / TOTAL) * 100}%`;
  const ref = last || $('.ms');
  $('.rail-chapter-num').textContent = ref.dataset.chapter;
  $('.rail-chapter-name').textContent = ref.dataset.name;
}

/* ───────────── Tour screen swap ───────────── */
const screens = $$('#tour-screens img');
const dots = $$('#tour-dots i');
let activeScreen = 0;
function setScreen(i) {
  if (i === activeScreen) return;
  const prev = screens[activeScreen];
  const next = screens[i];
  const dir = i > activeScreen ? 1 : -1;
  activeScreen = i;
  dots.forEach((d, k) => d.classList.toggle('on', k === i));
  screens.forEach((s) => { if (s !== prev && s !== next) { s.classList.remove('on'); s.style.zIndex = 0; } });
  next.classList.add('on');
  if (!motionOK) { prev.classList.remove('on'); return; }
  gsap.killTweensOf([prev, next]);
  prev.style.zIndex = 1; next.style.zIndex = 2;
  gsap.fromTo(next,
    { clipPath: dir > 0 ? 'inset(100% 0 0 0 round 36px)' : 'inset(0 0 100% 0 round 36px)', scale: 1.12 },
    { clipPath: 'inset(0% 0 0% 0 round 36px)', scale: 1, duration: 0.75, ease: 'expo.out', onComplete: () => prev.classList.remove('on') });
  gsap.fromTo(prev, { scale: 1, filter: 'brightness(1)' }, { scale: 0.94, filter: 'brightness(0.7)', duration: 0.75, ease: 'expo.out', clearProps: 'scale,filter' });
  gsap.fromTo('.tour-phone', { rotate: dir * 2.5, y: dir * 10 }, { rotate: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.55)' });
}

/* ───────────── No motion: everything visible ───────────── */
if (!motionOK) {
  document.documentElement.classList.remove('intro');
  $$('.ms').forEach((el) => el.classList.add('is-on'));
  $('.track-fill').style.clipPath = 'none';
  updateRail();
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    $$('.tour-step').forEach((step, i) => ScrollTrigger.create({ trigger: step, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && setScreen(i) }));
  }
} else {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion');

  /* ── Hero: set starting states before the opening plays ── */
  gsap.set('.hero-title .line > span', { yPercent: 115, rotate: 3 });
  gsap.set(['.hero-eyebrow', '.hero-sub', '.hero-stores', '.hero-trust li'], { opacity: 0, y: 18 });
  gsap.set('.phone-front', { opacity: 0, y: 120, rotateY: -28, rotateX: 12, scale: 0.9 });
  gsap.set('.phone-back', { opacity: 0, x: 90, y: 60, rotate: 6 });
  gsap.set('.chip', { opacity: 0, scale: 0.4 });

  let heroPlayed = false;
  function playHero() {
    if (heroPlayed) return;
    heroPlayed = true;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.6 }, 0)
      .to('.hero-title .line > span', { yPercent: 0, rotate: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, 0.05)
      .to('.hero-sub', { opacity: 1, y: 0, duration: 0.7 }, 0.5)
      .to('.hero-stores', { opacity: 1, y: 0, duration: 0.7 }, 0.62)
      .to('.hero-trust li', { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.75)
      .to('.phone-front', { opacity: 1, y: 0, rotateY: -8, rotateX: 4, scale: 1, duration: 1.4, ease: 'expo.out' }, 0.15)
      .to('.phone-back', { opacity: 1, x: 0, y: 0, rotate: 0, duration: 1.4, ease: 'expo.out' }, 0.3)
      .to('.chip', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2.4)', stagger: { each: 0.12, from: 'random' } }, 0.75)
      .add(startAmbient, 1.6);
  }

  function startAmbient() {
    // Chips and phone keep breathing gently.
    $$('.chip').forEach((c, i) => gsap.to(c, { y: i % 2 ? 10 : -10, duration: 2.4 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    gsap.to('.phone-front', { y: -12, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    // Little hearts float up from behind the phone, forever.
    $$('.heart').forEach((h, i) => gsap.fromTo(h, { y: 30, opacity: 0, scale: 0.6 }, { y: -90, opacity: 0, scale: 1.1, duration: 4, delay: i * 1.3, repeat: -1, ease: 'sine.out', keyframes: { opacity: [0, 0.9, 0] } }));
  }

  // Pointer parallax: chips drift by their depth, the phone tilts toward the cursor.
  const stage = $('.hero-stage');
  if (window.matchMedia('(pointer: fine)').matches) {
    const movers = $$('.chip').map((c) => ({ d: Number(c.dataset.depth) || 1, x: gsap.quickTo(c, 'x', { duration: 0.8, ease: 'power3.out' }) }));
    const tiltY = gsap.quickTo('.phone-front', 'rotateY', { duration: 1, ease: 'power3.out' });
    const tiltX = gsap.quickTo('.phone-front', 'rotateX', { duration: 1, ease: 'power3.out' });
    const backX = gsap.quickTo('.phone-back', 'x', { duration: 1.2, ease: 'power3.out' });
    $('.hero').addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - (r.left + r.width / 2)) / r.width;
      const py = (e.clientY - (r.top + r.height / 2)) / r.height;
      movers.forEach((m) => m.x(px * 34 * m.d));
      tiltY(-8 + px * 16);
      tiltX(4 - py * 10);
      backX(px * -18);
    });
  }

  // Leaving the hero: phones rise at different speeds.
  gsap.to('.hero-stage', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.phone-back', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ── Opening: rings draw, lock into the logo, then the logo flies to the nav ── */
  const C = 2 * Math.PI * 74;
  gsap.set('.ring', { strokeDasharray: C, strokeDashoffset: C });
  let introDone = false;
  function finishIntro() {
    if (introDone) return;
    introDone = true;
    document.documentElement.classList.remove('intro');
    ScrollTrigger.refresh();
    playHero();
  }
  const intro = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
  intro
    .fromTo('.ring-a', { x: -170, y: 70 }, { x: 0, y: 0, duration: 1.15 }, 0)
    .fromTo('.ring-b', { x: 170, y: -70 }, { x: 0, y: 0, duration: 1.15 }, 0)
    .to('.ring', { strokeDashoffset: 0, duration: 1.05 }, 0.05)
    .to('.intro-mark', { opacity: 1, duration: 0.3 }, 1.05)
    .to('.rings-svg', { opacity: 0, duration: 0.3 }, 1.05)
    .fromTo('.intro-stage', { scale: 1 }, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 1.05)
    .to('.intro-word', { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 1.1)
    .add(() => {
      // Fly the mark onto the nav logo, while the curtain lifts.
      const from = $('.intro-stage').getBoundingClientRect();
      const to = $('.brand img').getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      gsap.timeline({ onComplete: finishIntro })
        .to('.intro-word', { opacity: 0, y: -10, duration: 0.3 }, 0)
        .to('.intro-stage', { x: dx, y: dy, scale: to.width / from.width, duration: 0.85, ease: 'expo.inOut' }, 0.05)
        .to('.intro-screen', { clipPath: 'inset(0 0 100% 0)', duration: 0.85, ease: 'expo.inOut' }, 0.2)
        .add(() => playHero(), 0.55)
        .add(() => { introDone = true; document.documentElement.classList.remove('intro'); ScrollTrigger.refresh(); }, 1.05);
    }, 1.75);
  gsap.set('.intro-word', { y: 10 });
  // Tap or key to skip; and never let the opening get stuck.
  const skip = () => { if (introDone) return; intro.kill(); gsap.to('.intro-screen', { opacity: 0, duration: 0.25, onComplete: finishIntro }); };
  $('.intro-screen').addEventListener('click', skip);
  window.addEventListener('keydown', skip, { once: true });
  setTimeout(skip, 5000);

  /* ── Scroll progress ── */
  gsap.to('.progress-fill', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  /* ── Feature band: endless, and it speeds up with your scroll ── */
  const rows = $$('.marquee-row').map((row) => ({ track: $('.marquee-track', row), dir: Number(row.dataset.dir), x: 0 }));
  let boost = 0;
  let scrollDir = 1;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => { boost = Math.min(Math.abs(self.getVelocity()) / 220, 10); scrollDir = self.direction; } });
  gsap.ticker.add((_, dt) => {
    const step = (0.045 * (1 + boost)) * dt;
    boost *= 0.92;
    rows.forEach((r) => {
      const half = r.track.scrollWidth / 2;
      r.x += r.dir * scrollDir * step;
      if (r.x <= -half) r.x += half;
      if (r.x > 0) r.x -= half;
      r.track.style.transform = `translate3d(${r.x}px,0,0)`;
    });
  });

  /* ── Statement: words light up as you read down ── */
  gsap.fromTo('.statement .w', { opacity: 0.12, y: 6 }, { opacity: 1, y: 0, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 82%', end: 'bottom 45%', scrub: 0.5 } });

  /* ── Differentiators: rise in, then tilt toward the cursor ── */
  gsap.set('.diff', { opacity: 0, y: 60, rotateX: -18 });
  ScrollTrigger.batch('.diff', { start: 'top 88%', onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }) });
  if (window.matchMedia('(pointer: fine)').matches) {
    $$('.diff').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotateY: px * 8, rotateX: -py * 8, y: -6, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
      });
      card.addEventListener('pointerleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: 0.6, ease: 'power3.out' }));
    });
  }

  /* ── Tour: the phone stays put and its screen changes with each step ── */
  $$('.tour-step').forEach((step, i) => {
    ScrollTrigger.create({ trigger: step, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && setScreen(i) });
    const parts = [$('.step-n', step), $('.step-kicker', step), $('h3', step), $('.desc', step), ...$$('.pills li', step), $('.step-phone', step)].filter(Boolean);
    gsap.from(parts, { opacity: 0, y: 40, duration: 0.8, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 75%' } });
    gsap.fromTo($('.step-n', step), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: step, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.tour-phone', { y: 80, opacity: 0, rotate: -4, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.tour-grid', start: 'top 80%' } });

  /* ── Every feature: cards flip up in waves ── */
  gsap.set('.feat', { opacity: 0, y: 50, rotateX: -50, transformOrigin: '50% 100%' });
  ScrollTrigger.batch('.feat', { start: 'top 92%', onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.06, ease: 'back.out(1.4)' }) });

  /* ── Journey ── */
  gsap.to('.track-fill', { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: '.journey-track', start: 'top 55%', end: 'bottom 55%', scrub: 0.4 } });
  $$('.ms').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'center 58%',
      onEnter: () => {
        el.classList.add('is-on');
        updateRail();
        gsap.fromTo($('.dot', el), { scale: 0.6, rotate: -30 }, { scale: 1.06, rotate: 0, duration: 0.7, ease: 'back.out(3)' });
        if (el.classList.contains('is-final')) burst($('.dot', el));
      },
      onLeaveBack: () => { el.classList.remove('is-on'); updateRail(); },
    });
  });
  updateRail();

  /* ── Generic reveals ── */
  ScrollTrigger.batch('.reveal', { start: 'top 88%', onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }) });
  gsap.from('.different > .eyebrow', { opacity: 0, x: -30, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.different', start: 'top 85%' } });
  ['.tour-head', '.all-head', '.journey-intro', '.safety-copy', '.faq'].forEach((sel) => {
    gsap.from(`${sel} > *`, { opacity: 0, y: 30, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: sel, start: 'top 85%' } });
  });

  /* ── Finale ── */
  gsap.from('.finale-rings', { scale: 0.5, opacity: 0, rotate: -40, duration: 1.2, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.finale', start: 'top 70%' } });
  gsap.from(['.finale h2', '.finale p', '.finale .store-row'], { opacity: 0, y: 30, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.finale', start: 'top 65%' } });

  /* ── Premium: perks pop, plans rise, prices count up ── */
  gsap.from('.perks li', { opacity: 0, scale: 0.6, duration: 0.6, stagger: 0.05, ease: 'back.out(2)', scrollTrigger: { trigger: '.perks', start: 'top 85%' } });
  gsap.from('.plan', { opacity: 0, y: 70, duration: 0.9, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: '.plans', start: 'top 85%' } });
  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const o = { v: 0 };
    gsap.to(o, { v: target, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.plans', start: 'top 85%' }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
  });
}

/* Gold confetti from the "Married" dot. */
function burst(dot) {
  if (!dot) return;
  const r = dot.getBoundingClientRect();
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('span');
    const size = 4 + Math.random() * 6;
    Object.assign(p.style, {
      position: 'fixed', left: `${r.left + r.width / 2}px`, top: `${r.top + r.height / 2}px`,
      width: `${size}px`, height: `${size}px`, borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      background: Math.random() > 0.35 ? '#c9932e' : '#c33b56', zIndex: 60, pointerEvents: 'none',
    });
    document.body.appendChild(p);
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 130;
    gsap.to(p, { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 40, rotate: Math.random() * 360, opacity: 0, duration: 1 + Math.random() * 0.6, ease: 'power2.out', onComplete: () => p.remove() });
  }
}

/* Soft gold sparkle behind the finale, only while it's on screen. */
(function sparkle() {
  const canvas = $('.sparkle');
  const finale = $('.finale');
  if (!canvas || !finale) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, pts = [], running = false, raf = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = finale.clientWidth; h = finale.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: Math.round((w * h) / 16000) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.8,
      v: 0.12 + Math.random() * 0.35, t: Math.random() * Math.PI * 2, gold: Math.random() > 0.3,
    }));
    if (reduce) draw(0);
  }
  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    for (const d of pts) {
      d.y -= d.v * dt; d.t += 0.03 * dt;
      if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
      const a = 0.35 + 0.45 * Math.sin(d.t);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.gold ? `rgba(243, 201, 120, ${a})` : `rgba(255, 255, 255, ${a * 0.7})`;
      ctx.fill();
    }
  }
  function loop() { draw(1); raf = requestAnimationFrame(loop); }
  const sparkleObserver = new IntersectionObserver(([e]) => {
    if (reduce) return;
    if (e.isIntersecting && !running) { running = true; loop(); }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  });
  sparkleObserver.observe(finale);
  window.addEventListener('resize', resize);
  resize();
})();
}
