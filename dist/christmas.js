const now = Date.now();
if (now >= Date.parse('2026-12-01T00:00:00+01:00') &&
    now < Date.parse('2027-01-07T00:00:00+01:00')) {
  decorate();
  addMusic();
}

function decorate() {
  document.body.classList.add('festive');
  const holly = `<svg viewBox="0 0 46 32" aria-hidden="true">
    <path fill="#7ed493" d="M36 20Q19 23 17 14Q8 15 1 1Q14 6 19 2Q20 10 29 8Z M32 23Q18 21 10 31Q23 27 25 32Q28 27 37 26Z"/>
    <g fill="#ff5759"><circle cx="33" cy="15" r="5"/><circle cx="40" cy="22" r="5"/><circle cx="30" cy="24" r="5"/></g></svg>`;
  document.querySelector('.hero-copy').insertAdjacentHTML('afterbegin',
    `<div class="greeting">${holly}Merry Christmas from Kairos!${holly}</div>`);
  const hero = document.querySelector('.hero');
  const colors = ['#ff6060','#ffdd78','#fff9d6','#8de5bc'];
  function lights() {
    const width = hero.clientWidth;
    const count = Math.max(8, Math.round(width / 42));
    const bulbs = Array.from({length:count}, (_,i) => {
      const x = (i+.5)/count;
      const y = 5 + 22*Math.sin(x*Math.PI*3)**2;
      return `<g transform="translate(${width*x} ${y}) rotate(${12*Math.cos(i)})">
        <path stroke="#07392b" stroke-width="6" d="M0 0v7"/>
        <ellipse class="bulb" style="color:${colors[i%4]};animation-delay:-${i%3}s" fill="currentColor" cy="12" rx="5" ry="8"/></g>`;
    });
    const wire = Array.from({length:121}, (_,i) =>
      `${width*i/120},${5+22*Math.sin(i*Math.PI/40)**2}`).join(' ');
    document.querySelectorAll('.garland').forEach(node => node.remove());
    hero.insertAdjacentHTML('afterbegin', `<svg class="garland" aria-hidden="true" viewBox="0 0 ${width} 54" preserveAspectRatio="none">
      <polyline points="${wire}" fill="none" stroke="#07392b" stroke-width="2"/>${bulbs.join('')}</svg>`);
    document.querySelector('.footer').append(hero.querySelector('.garland').cloneNode(true));
  }
  document.querySelector('link[rel="icon"]').href = 'assets/christmas-icon.svg?v=2';
  document.querySelector('.care').insertAdjacentHTML('beforebegin', `
    <div class="sleigh-track" aria-hidden="true">
      <img src="assets/santa-sleigh.png" alt="">
    </div>`);
  for (const id of ['gallery-title', 'families-title', 'visit-title']) {
    document.getElementById(id).insertAdjacentHTML('beforeend', holly);
  }
  const contact = document.querySelector('#visit a.button').href;
  document.querySelector('#gallery').insertAdjacentHTML('beforebegin', `
    <section class="holiday-care" aria-labelledby="holiday-title">
      <div class="wrap">
        <img src="assets/kairos-christmas.png" width="600" height="595" loading="lazy"
          alt="Two children decorating a Christmas tree together">
        <div>
          <h2 id="holiday-title">Need childcare over the holidays?</h2>
          <p>Kairos offers 24-hour care in Egbeda, including holidays. Send us the dates and times you need on WhatsApp so we can check availability.</p>
          <a class="button" href="${contact}">Ask about holiday care</a>
        </div>
      </div>
    </section>`);
  lights();
  window.addEventListener('resize', lights);
  for (const side of ['left','right']) {
    hero.insertAdjacentHTML('afterbegin', `<svg class="baubles ${side}" aria-hidden="true" viewBox="0 0 300 320">
      <g class="pendant"><path stroke="#ffdc8b" stroke-width="2" d="M79 16v143"/>
      <rect x="66" y="150" width="26" height="18" rx="4" fill="#ffc454"/>
      <circle cx="79" cy="202" r="44" fill="#ec3949"/>
      <path d="M37 190l14 9 14-9 14 9 14-9 14 9 14-9M37 213l14 9 14-9 14 9 14-9 14 9 14-9" stroke="#ffe7b2" stroke-width="5" fill="none"/>
      <path d="M54 180l9-7" stroke="#ff9585" stroke-width="8" stroke-linecap="round"/></g>
      <g class="pendant"><path stroke="#ffdc8b" stroke-width="2" d="M200 25v68"/>
      <path fill="#ffd05b" stroke="#ffd05b" stroke-linejoin="round" stroke-width="7" d="M200 84l12 26 30 3-22 21 6 29-26-14-26 14 6-29-22-21 30-3Z"/>
      <path fill="#fff2b9" d="M200 94v34l-33-12 25-3Z"/></g>
      <path fill="#fff1c4" d="M169 218q2 24 18 26-16 2-18 26-2-24-18-26 16-2 18-26M32 78q1 15 12 17-11 1-12 17-1-16-12-17 11-2 12-17"/></svg>`);
  }
}

// Schedule a few beats ahead so the first note can play immediately.
function carols(ctx) {
  // Lowercase notes are one octave above uppercase. Dashes hold a note.
  const jingle = [
    'EEE-EEE-','EGCDE---','FFFFFEEE','EDDED-G-',
    'EEE-EEE-','EGCDE---','FFFFFEEE','GGFDC---'
  ].join('');
  const wish = 'G' + 'c-cdcB' + 'A-AA-A' + 'd-dedc' + 'B-GG-G' +
    'e-efed' + 'c-A-GG' + 'A-d-B-' + 'c---G-' +
    'c-cc--' + 'B-BB--' + 'c-B-A-' + 'G---G-' +
    'e-efed' + 'c-A-GG' + 'A-d-B-' + 'c-----';
  const songs = [
    [jingle, .325, 4, 'C C C C F C G G C C C C F C G C'],
    [wish, .265, 6, 'C F D G E A F C C G F G E A G C']
  ];
  const duration = songs.reduce((sum,[notes,beat]) => sum + notes.length*beat + 2.5, 0);
  const score = [];
  const pitches = {C:60,D:62,E:64,F:65,G:67,A:69,B:71};
  function strike(note, start, volume, bass = false) {
    score.push({note, start, volume, bass});
  }
  function play({note, volume, bass}, start) {
    const midi = pitches[note.toUpperCase()] + (note === note.toLowerCase() ? 12 : 0) - (bass ? 12 : 0);
    const hz = 440 * 2 ** ((midi-69)/12);
    for (const [multiple,level,tail] of [[1,1,1.55],[2,.23,.8],[3.01,.08,.42]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = hz*multiple;
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(volume*level,start+.018);
      gain.gain.exponentialRampToValueAtTime(.00001,start+tail);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start+tail);
    }
  }
  let offset = .05;
  for (const [notes,beat,bar,chords] of songs) {
    [...notes].forEach((note,i) => {
      if (note !== '-') strike(note,offset+i*beat,.085);
    });
    chords.split(' ').forEach((root,i) => {
      const t = offset + (i*bar + (bar === 6 ? 1 : 0))*beat;
      strike(root,t,.048,true);
      strike({C:'G',F:'c',G:'d',D:'A',E:'B',A:'e'}[root],t+2*beat,.032,true);
    });
    offset += notes.length*beat + 2.5;
  }
  score.sort((a,b) => a.start - b.start);
  let index = 0;
  let origin = ctx.currentTime;
  function schedule() {
    const now = ctx.currentTime;
    while (origin + score[index].start < now + 3) {
      const time = origin + score[index].start;
      if (time >= now) play(score[index], time);
      if (++index === score.length) {
        index = 0;
        origin += duration;
      }
    }
  }
  schedule();
  setInterval(schedule, 750);
}

function addMusic() {
  if (!window.AudioContext) return;
  const button = document.createElement('button');
  button.className = 'carols';
  button.type = 'button';
  document.body.append(button);
  const gestures = new AbortController();
  let audio;
  function syncPlayback() {
    const playing = audio?.state === 'running';
    if (playing) gestures.abort();
    button.title = playing ? 'Pause music' : 'Play music';
    button.setAttribute('aria-label', button.title);
    button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 4 5 9H2v6h3l6 5Z"/>
      <path d="${playing ? 'M15 8a6 6 0 0 1 0 8M18 4a10 10 0 0 1 0 16' : 'm16 9 6 6m0-6-6 6'}"/>
    </svg>`;
  }
  function start() {
    try {
      if (!audio) {
        audio = new AudioContext();
        audio.onstatechange = syncPlayback;
        carols(audio);
      }
      if (audio.state !== 'running') audio.resume().catch(syncPlayback);
    } finally {
      syncPlayback();
    }
  }
  function unlock(event) {
    if (button.contains(event.target) || event.repeat) return;
    start();
  }
  for (const event of ['pointerdown', 'pointerup', 'click', 'keydown', 'touchend']) {
    document.addEventListener(event, unlock, {capture:true, signal:gestures.signal, passive:true});
  }
  button.onclick = () => {
    if (audio?.state === 'running') {
      gestures.abort();
      audio.suspend().then(syncPlayback);
    } else {
      start();
    }
  };
  start();
}
