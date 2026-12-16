'use strict';

// Original sticker illustrations. The face, paws and accessories move independently.
const mascotArt = (() => {
  const crown = `<g transform="rotate(-9 72 30)" stroke="#b36137" stroke-width="2.3">
    <path d="M55 34 50 14 63 21 70 7 81 19 93 10 90 32Z" fill="url(#gold)"/>
    <path d="M55 33Q71 28 90 31" fill="none" stroke-width="6"/>
    <path d="M55 33Q71 28 90 31" fill="none" stroke="#ffda55" stroke-width="3"/>
    <path fill="#ff4682" d="m71 17 5 5-4 6-6-5z"/>
    <g fill="#fff295"><circle cx="50" cy="14" r="3"/><circle cx="70" cy="7" r="3"/><circle cx="93" cy="10" r="3"/></g>
  </g>`;
  const friends = [
    {
      name: 'قطّة بتاج', light: '#fff0b8', dark: '#ffa34b', line: '#783d38',
      back: `<path d="M22 73Q19 14 29 18Q38 18 58 42L92 43Q109 15 119 19Q126 23 121 75Z" fill="url(#fur)"/>
        <path d="M31 54 30 30 47 46M101 46 115 30 115 54" fill="#ff9396" stroke="none"/>`,
      head: 'M25 54Q39 36 71 36Q111 34 121 61C139 109 107 115 72 115S6 100 25 54Z',
      details: `<g stroke="none">
        <path fill="#e38049" d="M54 39Q56 58 64 37L68 37Q73 68 78 37L82 37Q90 56 91 39Q76 34 54 39"/>
        <path fill="#fff4d6" d="M30 94Q42 103 55 88Q72 69 89 88Q101 103 114 94Q109 113 72 113Q35 113 30 94"/>
        </g><path d="M31 86 12 82M30 92 15 97M114 86 132 82M114 92 129 98" stroke-width="2.6"/>${crown}`,
      nose: '<path d="M67 80Q72 77 77 80Q72 89 67 80Z" fill="#854441" stroke="none"/>'
    },
    {
      name: 'أرنوبة بفيونكة', light: '#fffdff', dark: '#ceb9fa', line: '#62447d',
      back: `<g fill="url(#fur)">
        <path d="M43 57C7 16 29 -28 60 42Z"/><path d="M81 46C87 -12 129 -6 103 55Z"/>
        <path fill="#ff9ec4" stroke="none" d="M46 48C14 -6 43 2 53 46M88 45C104 -6 119 8 97 47"/>
      </g>`,
      head: 'M24 77Q27 37 70 37T120 76Q135 117 71 116T24 77Z',
      details: `<g transform="rotate(15 104 43)" fill="url(#rose)" stroke="#ac385f" stroke-width="2.5">
        <path d="M101 43Q82 21 81 41T101 47Q124 67 122 46T101 43"/>
        <circle cx="101" cy="45" r="6" fill="#ff8ca5"/><path d="m88 37 4 2M112 42l3-2" stroke="#fff5f4"/>
        </g><path d="M65 50q7-8 13 0" fill="none" stroke="#fff" stroke-width="4"/>`,
      nose: '<path d="M68 80Q72 75 76 80L72 84Z" fill="#d26188" stroke="none"/>'
    },
    {
      name: 'حوت صغير', light: '#a9fff1', dark: '#32bcd7', line: '#275674',
      back: `<path d="M106 103Q145 109 141 76Q129 71 123 84Q115 70 105 77Z" fill="url(#fur)"/>
        <g fill="#79e5ff" stroke="#328bbc" stroke-width="2.5">
          <path d="M68 39C65 24 32 29 40 13Q55 2 70 28C72 2 107 -2 103 14Q102 21 87 22Q77 24 76 40Z"/>
          <circle cx="113" cy="23" r="5"/><circle cx="27" cy="29" r="4"/>
          <path d="M46 15q3-3 7 1M89 11l6-1" stroke="white"/>
        </g>`,
      head: 'M19 85Q19 32 71 32C107 32 125 54 125 83Q123 116 75 116T19 85Z',
      details: `<path d="M24 94Q38 104 54 89Q72 68 90 89Q105 104 121 94Q111 115 73 114Q35 114 24 94" fill="#ecffff" stroke="none"/>
        <path d="M37 55Q44 44 55 44" fill="none" stroke="white" stroke-width="5" opacity=".9"/>
        <path d="M95 43Q98 51 105 51Q98 53 96 61Q94 52 87 52Q94 50 95 43" fill="#fff4a4" stroke="none"/>`
    },
    {
      name: 'سمندل وردي', light: '#ffebf0', dark: '#ff8fb0', line: '#86375f',
      back: `<defs><path id="gills" fill="url(#rose)" d="M34 48C11 9 -2 36 20 55C-3 48 1 73 21 71C2 79 11 101 34 82Z"/></defs>
        <use href="#gills"/><use href="#gills" transform="translate(144 0) scale(-1 1)"/>`,
      head: 'M23 78C18 20 126 20 121 78Q128 116 72 116T23 78Z',
      details: `<g fill="#ed74a3" stroke="none"><circle cx="64" cy="55" r="3"/><circle cx="72" cy="49" r="4"/><circle cx="80" cy="55" r="3"/></g>${crown}`
    }
  ];

  function draw(index, correct) {
    const friend = friends[index];
    const spark = '<path d="M0-9Q1-1 8 0Q1 1 0 9Q-1 1-8 0Q-1-1 0-9"/>';
    const extras = correct ? `<g stroke="none" fill="#ffc039">
      <g class="twinkle" transform="translate(16 29)">${spark}</g>
      <g class="twinkle" transform="translate(129 17)">${spark}</g>
      <g class="twinkle" transform="translate(135 100)">${spark}</g>
      <circle fill="#ff5994" cx="10" cy="54" r="3.5"/>
      <circle fill="#a573ff" cx="133" cy="43" r="4"/>
      </g>` : '';
    return `<svg viewBox="0 0 144 144" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="${friend.line}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <title>${friend.name}</title>
      <defs>
        <radialGradient id="fur" cx=".42" cy=".26" r=".8"><stop stop-color="${friend.light}"/><stop offset="1" stop-color="${friend.dark}"/></radialGradient>
        <linearGradient id="rose" x2=".2" y2="1"><stop stop-color="#ff9db8"/><stop offset=".9" stop-color="#ff3470"/></linearGradient>
        <linearGradient id="gold" x2=".3" y2="1"><stop stop-color="#fffc97"/><stop offset=".9" stop-color="#ffbd28"/></linearGradient>
        <g id="eye" stroke="none">
          <ellipse rx="9" ry="11" fill="#392039"/>
          <ellipse cy="6" rx="5" ry="3" fill="#955469"/>
          <circle cx="-3" cy="-4" r="3.7" fill="white"/><circle cx="3.8" cy="1" r="1.8" fill="white"/>
        </g>
      </defs>
      <ellipse cx="72" cy="133" rx="42" ry="6" fill="#652652" opacity=".14" stroke="none"/>
      <g class="buddy">
        <path d="M33 98Q25 135 72 134T111 98" fill="url(#fur)"/>
        <g class="buddy-head">
          ${friend.back}
          <path d="${friend.head}" fill="url(#fur)"/>
          ${friend.details}
          <g stroke="none" fill="#ff7596" opacity=".73">
            <ellipse cx="38" cy="86" rx="10" ry="5.7"/><ellipse cx="106" cy="86" rx="10" ry="5.7"/>
          </g>
          <g class="blink"><use href="#eye" x="48" y="72"/><use href="#eye" x="96" y="72"/></g>
          ${friend.nose || ''}
          ${correct ? `<path d="M60 85Q72 89 84 85Q82 102 72 102Q62 102 60 85Z" fill="#602236" stroke-width="2.6"/>
            <path d="M65 96Q72 90 79 96Q72 106 65 96" fill="#ff7994" stroke="none"/>` :
            '<path d="M62 86Q72 97 82 86" stroke="#552444" stroke-width="3.8"/>'}
        </g>
        ${correct ? '' : `<g class="love" stroke="#ac315f" stroke-width="3">
          <path d="M72 139C25 112 58 90 72 106C86 90 119 112 72 139Z" fill="url(#rose)"/>
          <path d="M57 112q1-5 6-5" stroke="#fff7ed"/></g>`}
        <g class="paw left-paw" fill="url(#fur)"><path d="M31 111C29 95 44 95 52 109Q63 130 46 131Q33 131 31 111Z"/></g>
        <g class="paw right-paw" fill="url(#fur)"><path d="M113 111C115 95 100 95 92 109Q81 130 98 131Q111 131 113 111Z"/></g>
      </g>
      ${extras}
    </svg>`;
  }
  return { count: friends.length, draw };
})();
