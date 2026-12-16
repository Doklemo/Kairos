if (document.documentElement.hasAttribute('data-christmas')) {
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
  for (const id of ['gallery-title', 'families-title']) {
    document.getElementById(id).insertAdjacentHTML('beforeend', holly);
  }
  const panel = document.querySelector('#visit .visit-panel');
  const visitButton = panel.querySelector('a.button');
  const contact = visitButton.href;
  panel.innerHTML = `
    <div>
      <h2 id="visit-title">Come visit Kairos <span>this Christmas</span></h2>
      <p>Bring your little one to meet us in Gowon Estate, Egbeda, Lagos. Message us on WhatsApp to choose a time.</p>
    </div>
    <img src="assets/christmas-visit.webp" fetchpriority="low" width="720" height="720"
      alt="Two children waving from a doorway trimmed with Christmas lights and a red bow">`;
  panel.firstElementChild.append(visitButton);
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

// Each character is a beat subdivision. Lowercase is the upper octave,
// "-" sustains, "." rests and L is low B. Each bar has one accompaniment chord.
function carols(ctx) {
  const deckVerse = 'G--FE-D- C-D-E-C- DEFG E--D C-L-C---';
  const songs = [
    ['Jingle Bells', .32, 4, 'C C C C F C G G C C C C F C G C',
      'EEE- EEE- EGC D E--- FFFF FEEE EDDE D-G- EEE- EEE- EGCD E--- FFFF FEEE GGFD C---'],
    ['Deck the Halls', .18, 8, 'C C F C C C F C G C D G C C F C',
      deckVerse + deckVerse + 'D--EF-D- E--FG-D- EFGAB-c- B-A-G--- G--FE-D- C-D-E-C- A-AG FEDC G-L-C---'],
    ['Silent Night', .34, 6, 'C C C C G G C C F F C C F F C C G G C C C G C C',
      'G--AG- E----- G--AG- E----- d---d- B----- c---c- G----- ' +
      'A---A- c--BA- G--AG- E----- A---A- c--BA- G--AG- E----- ' +
      'd---d- f--dB- c----- e----- c-G-E- G--FD- C----- ------'],
    ['We Wish You a Merry Christmas', .26, 6, 'C F D G E A F C C G F G E A G C',
      'c-cdcB A-AA-A d-dedc B-GG-G e-efed c-A-GG A-d-B- c---G- ' +
      'c-cc-- B-BB-- c-B-A- G---G- e-efed c-A-GG A-d-B- c-----', 'G'],
    ['Joy to the World', .19, 8, 'C G C C G C C G C C G G C C F C',
      'c---B--A G-----FE D---C--- G---A--- A---B--- B---c--- c-cBA-G- GFE-c-cB ' +
      'A-G-GFE- EEEE E-FG FFFF F-GA G---F--E D---D--D D---D--E F---E--D C-------']
  ];

  // Bake each distinct pitch once. Playback uses a single buffer source,
  // independent of UI animation, timer throttling and scrolling.
  const rate = 24000;
  const tail = 2;
  const pitches = { L:59, C:60, D:62, E:64, F:65, G:67, A:69, B:71 };
  const fifth = { C:'G', F:'c', G:'d', D:'A', E:'B', A:'e' };
  const samples = new Map();
  function tone(midi) {
    if (samples.has(midi)) return samples.get(midi);
    const step = 2 * Math.PI * 440 * 2 ** ((midi - 69) / 12) / rate;
    const wave = new Float32Array(rate * tail);
    // Rotate a unit vector by one sample, then derive the upper harmonics
    // from the fundamental. Avoid millions of trig calls on mobile.
    const sinStep = Math.sin(step), cosStep = Math.cos(step);
    const decay1 = Math.exp(-3.6 / rate), decay2 = Math.exp(-6 / rate), decay3 = Math.exp(-9 / rate);
    let sine = 0, cosine = 1, first = 1, second = .14, third = .035;
    for (let i = 0; i < wave.length; i++) {
      const rise = Math.min(1, i / (.03 * rate));
      const attack = rise * rise * (3 - 2 * rise);
      const release = Math.min(1, (wave.length - 1 - i) / (.12 * rate));
      wave[i] = attack * release * release * sine *
        (first + second * 2 * cosine + third * (3 - 4 * sine * sine));
      const next = sine * cosStep + cosine * sinStep;
      cosine = cosine * cosStep - sine * sinStep;
      sine = next;
      first *= decay1;
      second *= decay2;
      third *= decay3;
    }
    samples.set(midi, wave);
    return wave;
  }

  const tracks = songs.map(([name, beat, bar, chords, melody, pickup = '']) => {
    const notes = (pickup + melody).replaceAll(' ', '');
    return { name, beat, bar, chords: chords.split(' '), notes, pickup: pickup.length,
      duration: notes.length * beat + tail + .4 };
  });
  const length = tracks.reduce((total, track) => total + track.duration, .1);
  const buffer = ctx.createBuffer(1, Math.ceil(length * rate), rate);
  const output = buffer.getChannelData(0);
  function mix(note, time, volume, transpose = 0) {
    const pitch = pitches[note.toUpperCase()] + (note === note.toLowerCase() ? 12 : 0);
    const wave = tone(pitch + transpose);
    const start = Math.round(time * rate);
    for (let i = 0; i < wave.length; i++) output[start + i] += volume * wave[i];
  }
  let offset = .05;
  for (const { beat, bar, chords, notes, pickup, duration } of tracks) {
    [...notes].forEach((note, i) => {
      if (note !== '-' && note !== '.') mix(note, offset + i * beat, .095);
    });
    chords.forEach((root, i) => {
      const t = offset + (i * bar + pickup) * beat;
      mix(root, t, .043, -12);
      mix(fifth[root], t + beat * bar / 2, .026, -12);
    });
    offset += duration;
  }
  return buffer;
}
function addMusic() {
  if (!window.AudioContext) return;
  const button = document.createElement('button');
  button.className = 'carols';
  button.type = 'button';
  document.body.append(button);
  const gestures = new AbortController();
  let audio, master, pauseTimer;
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
        const player = audio.createBufferSource();
        player.buffer = carols(audio);
        player.loop = true;
        master = audio.createGain();
        master.gain.value = 0;
        player.connect(master).connect(audio.destination);
        player.start();
      }
      clearTimeout(pauseTimer);
      master.gain.setTargetAtTime(1, audio.currentTime, .012);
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
      master.gain.setTargetAtTime(0, audio.currentTime, .01);
      pauseTimer = setTimeout(() => audio.suspend().then(syncPlayback), 90);
    } else {
      start();
    }
  };
  start();
}
