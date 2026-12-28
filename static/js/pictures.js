/** Hand-drawn SVG pictures. Each one returns shapes in a 400 x 400 space. */
/* PICTURES: each returns SVG shapes in a 400 x 400 space */
const circle = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const rect = (x, y, w, h, f, r = 0, e = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const path = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const line = (d, s, w, e = '') =>
  `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const cloud = (x, y, k, f) =>
  `<g transform="translate(${x} ${y}) scale(${k})" fill="${f}"><circle cx="0" cy="0" r="20"/><circle cx="26" cy="-12" r="27"/><circle cx="56" cy="0" r="20"/><rect x="-6" y="-2" width="68" height="22" rx="11"/></g>`;
const table = (p) => rect(-400, 290, 1200, 500, p.a) + rect(-400, 290, 1200, 10, p.d, 0, 'opacity=".18"');
/** k = words that trigger the picture (regex), f = draws it with a palette. */
export const PICTURES = {
  swim: {
    k: 'swim|pool',
    f: (p) =>
      rect(-400, -400, 1200, 1200, p.a) +
      [90, 150, 210, 270]
        .map((y, i) =>
          line(`M-40 ${y}q30 -34 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0`, i % 2 ? p.c : p.l, 13),
        )
        .join(''),
  },
  beach: {
    k: 'beach|sea|ocean|surf|island|holiday|vacation|summer|bali|hawaii|maldives|greece|dive|diving',
    f: (p) =>
      circle(200, 170, 62, p.c) +
      rect(-400, 205, 1200, 130, p.a) +
      line('M130 228H270M155 250H245M175 272H225', p.c, 7, 'opacity=".8"') +
      path('M-400 320Q-100 280 200 312T800 300V800H-400Z', p.l) +
      path('M-400 345Q-60 300 220 338T800 325V800H-400Z', p.c) +
      line('M318 350Q300 240 330 140', p.d, 13) +
      path(
        'M330 140Q270 90 215 135Q280 125 330 140Q300 150 262 205Q325 175 330 140Q345 175 398 190Q375 145 330 140Q380 110 415 130Q375 80 330 140Q330 95 290 70Q310 110 330 140',
        p.b,
      ) +
      path('M90 350L150 262Q90 250 50 300Z', p.a) +
      line('M100 280L128 358', p.d, 5),
  },
  plane: {
    k: 'travel|trip|fly|abroad|visit|explore|world|countr|passport|japan|tokyo|paris|london|italy|adventure|backpack|vacation|tour',
    f: (p) =>
      circle(300, 110, 48, p.c) +
      cloud(40, 120, 1.2, p.l) +
      cloud(270, 300, 1.5, p.l) +
      cloud(20, 340, 1.7, p.l) +
      line('M-60 330Q60 300 130 240', p.l, 5, 'stroke-dasharray="2 16"') +
      `<g transform="rotate(-24 210 205)">` +
      path('M95 205Q95 186 130 186H290Q335 188 345 208Q330 222 290 224H130Q95 224 95 205Z', p.l) +
      path('M95 205Q95 224 130 224H290Q330 222 345 208Q300 212 95 205Z', p.b) +
      path('M190 208H240L195 300H168Z', p.a) +
      path('M200 186H238L205 125H184Z', p.a) +
      path('M98 200L80 145H106L138 188Z', p.a) +
      [0, 1, 2, 3, 4].map((i) => circle(175 + i * 24, 199, 5, p.d)).join('') +
      path('M312 192Q332 196 338 204H312Z', p.d) +
      '</g>',
  },
  mountain: {
    k: 'hik|mountain|climb|nature|outdoor|camp|ski|snow|challenge|summit|brave|courage|confiden',
    f: (p) =>
      circle(280, 110, 42, p.c) +
      path('M-400 330L60 130L190 270L300 180L800 380V800H-400Z', p.b, 'opacity=".75"') +
      path('M-80 400L190 95L480 400Z', p.a) +
      path('M190 95L480 400H230L250 290L200 220Z', p.d, 'opacity=".28"') +
      path('M190 95L246 157L222 178L200 158L176 184L150 141Z', p.l) +
      path('M-400 350Q60 300 240 345T800 330V800H-400Z', p.d) +
      line('M190 95V52', p.d, 5) +
      path('M190 52L228 64L190 76Z', p.c),
  },
  city: {
    k: 'city|move|new york|job|career|promot|work|office|apartment|dubai|profession|interview',
    f: (p) =>
      circle(95, 115, 46, p.c) +
      [
        [-140, 210, 70],
        [-60, 170, 75],
        [20, 225, 60],
        [250, 190, 70],
        [325, 140, 70],
        [400, 210, 90],
        [-230, 150, 80],
        [495, 170, 90],
      ]
        .map((b) => rect(b[0], b[1], b[2], 600, p.b))
        .join('') +
      rect(85, 150, 82, 600, p.a) +
      rect(172, 75, 78, 600, p.d) +
      path('M172 75L211 28L250 75Z', p.d) +
      rect(255, 235, 85, 600, p.a) +
      [0, 1, 2, 3, 4, 5, 6]
        .map((i) =>
          [0, 1, 2]
            .map(
              (j) =>
                rect(184 + j * 20, 95 + i * 36, 12, 20, (i + j) % 3 ? p.c : p.a) +
                (i < 5 ? rect(97 + j * 22, 172 + i * 36, 13, 20, (i * j) % 2 ? p.d : p.l) : ''),
            )
            .join(''),
        )
        .join('') +
      rect(-400, 350, 1200, 400, p.d),
  },
  home: {
    k: 'house|home|apartment|rent|garden|decor|renovat|move',
    f: (p) =>
      circle(310, 100, 40, p.c) +
      cloud(30, 110, 1, p.l) +
      path('M-400 320Q100 270 400 315T800 310V800H-400Z', p.b) +
      rect(100, 185, 200, 150, p.l) +
      rect(230, 185, 70, 150, p.d, 0, 'opacity=".12"') +
      path('M75 195L200 90L325 195Z', p.a) +
      path('M200 90L325 195H255Z', p.d, 'opacity=".25"') +
      rect(255, 105, 24, 50, p.d) +
      rect(178, 250, 46, 85, p.d, 4) +
      circle(214, 295, 4, p.c) +
      rect(120, 215, 42, 42, p.c) +
      rect(240, 215, 42, 42, p.c) +
      line('M141 215V257M120 236H162M261 215V257M240 236H282', p.l, 4) +
      path('M180 335H222L250 420H150Z', p.l) +
      circle(75, 300, 36, p.a) +
      circle(48, 322, 26, p.a) +
      circle(335, 310, 30, p.a),
  },
  car: {
    k: 'cars?\\b|driv|licen[sc]e|road|vehicle|tesla|bmw|motor',
    f: (p) =>
      circle(90, 110, 44, p.c) +
      path('M-400 270L40 190L170 250L330 170L800 280V500H-400Z', p.b) +
      rect(-400, 290, 1200, 500, p.d) +
      line('M-60 370H20M80 370H160M220 370H300M360 370H440', p.c, 8) +
      path(
        'M55 300Q50 245 95 240L135 190Q145 178 165 178H245Q262 178 274 192L308 238Q350 242 352 275V300Z',
        p.a,
      ) +
      path('M150 196H195V238H118ZM207 196H243Q252 196 260 206L284 238H207Z', p.l) +
      path('M55 280H352V300H55Z', p.d, 'opacity=".25"') +
      rect(334, 255, 18, 14, p.c, 4) +
      [120, 290]
        .map(
          (x) =>
            circle(x, 302, 30, p.d) +
            circle(x, 302, 28, p.d, `stroke="${p.l}" stroke-width="3"`) +
            circle(x, 302, 12, p.l),
        )
        .join(''),
  },
  books: {
    k: 'read|book|learn|language|english|spanish|knowledge|write|writing|novel|school|skill',
    f: (p) =>
      table(p) +
      circle(200, 170, 120, p.c, 'opacity=".55"') +
      rect(95, 250, 215, 42, p.d, 6) +
      rect(110, 257, 200, 28, p.l) +
      rect(115, 205, 190, 45, p.b, 6) +
      rect(115, 215, 190, 6, p.l) +
      rect(90, 165, 205, 40, p.a, 6) +
      rect(100, 172, 195, 26, p.l) +
      path('M195 160Q150 125 95 145V72Q150 55 195 88Q240 55 295 72V145Q240 125 195 160Z', p.l) +
      path('M195 160Q240 125 295 145V72Q240 55 195 88Z', p.d, 'opacity=".12"') +
      line(
        'M115 92Q150 84 178 100M115 114Q150 106 178 122M215 100Q245 84 277 92M215 122Q245 106 277 114',
        p.a,
        4,
      ),
  },
  grad: {
    k: 'graduat|degree|universit|college|exam|diploma|stud|grades|master|phd|sat\\b',
    f: (p) =>
      circle(200, 200, 135, p.c, 'opacity=".6"') +
      path('M125 205V265Q200 310 275 265V205Z', p.a) +
      path('M200 285Q250 285 275 265V205L200 240Z', p.d, 'opacity=".25"') +
      path('M50 175L200 105L350 175L200 245Z', p.d) +
      line('M200 175L318 195V270', p.c, 6) +
      path('M306 268H330L336 315H300Z', p.c) +
      [
        [60, 80, p.a],
        [330, 70, p.b],
        [120, 60, p.l],
        [260, 40, p.c],
        [40, 280, p.b],
        [90, 340, p.a],
        [350, 350, p.l],
      ]
        .map((q, i) => rect(q[0], q[1], 20, 10, q[2], 2, `transform="rotate(${i * 47} ${q[0]} ${q[1]})"`))
        .join(''),
  },
  fit: {
    k: 'fit\\b|fitness|gym|muscle|strong|workout|exercis|weight|sport|train|body|health|shape',
    f: (p) =>
      table(p) +
      circle(200, 160, 105, p.c, 'opacity=".6"') +
      rect(90, 232, 220, 18, p.d, 9) +
      rect(116, 180, 30, 122, p.b, 9) +
      rect(84, 197, 28, 88, p.d, 9) +
      rect(254, 180, 30, 122, p.b, 9) +
      rect(288, 197, 28, 88, p.d, 9) +
      rect(116, 180, 10, 122, p.l, 5, 'opacity=".5"') +
      rect(254, 180, 10, 122, p.l, 5, 'opacity=".5"') +
      rect(172, 105, 56, 125, p.l, 14) +
      rect(182, 88, 36, 20, p.d, 6) +
      rect(172, 160, 56, 70, p.a, 14),
  },
  run: {
    k: 'run|marathon|walk|steps|jog|5k|10k|race',
    f: (p) =>
      circle(200, 165, 75, p.c) +
      path('M-400 260L20 180L150 235L300 165L800 260V800H-400Z', p.b) +
      path('M-400 280Q200 235 800 280V800H-400Z', p.a) +
      path('M188 262H212Q205 300 330 420H20Q190 310 188 262Z', p.l) +
      line('M200 275Q200 320 165 400', p.a, 5, 'stroke-dasharray="12 12"') +
      circle(214, 150, 17, p.d) +
      line('M208 178L196 226', p.d, 24) +
      line('M206 182L238 204L256 188M202 184L172 200L164 224', p.d, 10) +
      line('M196 230L228 254L218 292M194 230L176 266L140 268', p.d, 13),
  },
  calm: {
    k: 'calm|peace|meditat|yoga|mind|relax|stress|mental|balance|breath|slow|spiritual|pray|faith|god|self|heal|happ',
    f: (p) =>
      circle(200, 160, 115, p.c) +
      circle(200, 160, 85, p.l, 'opacity=".35"') +
      rect(-400, 295, 1200, 500, p.b) +
      path('M95 315Q200 280 305 315Q200 345 95 315Z', p.a) +
      circle(200, 130, 25, p.d) +
      path('M170 170Q200 152 230 170L236 268H164Z', p.d) +
      line('M172 176Q138 220 118 272M228 176Q262 220 282 272', p.d, 14) +
      path('M105 300Q120 262 200 262T295 300Q250 316 200 296Q150 316 105 300Z', p.d),
  },
  love: {
    k: 'love|partner|relationship|boyfriend|girlfriend|husband|wife|marr|wedding|date|dating|engag|soulmate|romant',
    f: (p) =>
      cloud(20, 330, 1.8, p.l) +
      cloud(270, 345, 1.8, p.l) +
      [
        [155, 170, 1, p.a],
        [265, 120, 0.62, p.b],
        [85, 85, 0.4, p.c],
      ]
        .map(
          (h) =>
            `<g transform="translate(${h[0]} ${h[1]}) scale(${h[2]})">` +
            line('M0 88Q14 130 0 230', p.d, 3) +
            path('M0 90C-120 10 -78 -80 -22 -70Q-6 -66 0 -44Q6 -66 22 -70C78 -80 120 10 0 90Z', h[3]) +
            line('M-52 -30Q-60 -8 -46 14', p.l, 9, 'opacity=".7"') +
            '</g>',
        )
        .join(''),
  },
  family: {
    k: 'famil|friend|kids?\\b|child|baby|mom|mum|dad|parent|son\\b|daughter|social|people|communit',
    f: (p) =>
      circle(200, 190, 100, p.c) +
      path('M-400 300Q200 235 800 300V800H-400Z', p.b) +
      [
        [120, 150, 1, p.a],
        [270, 145, 1.05, p.d],
        [195, 205, 0.62, p.l],
      ]
        .map(
          (h) =>
            `<g transform="translate(${h[0]} ${h[1]}) scale(${h[2]})">` +
            circle(0, 0, 24, h[3] == p.d ? p.a : p.d) +
            path('M-32 62Q-30 32 0 32T32 62L36 125H-36Z', h[3]) +
            rect(-24, 122, 19, 58, p.d, 6) +
            rect(5, 122, 19, 58, p.d, 6) +
            '</g>',
        )
        .join('') +
      line('M150 205L176 243M238 205L214 243', p.d, 8),
  },
  money: {
    k: 'money|sav|rich|wealth|invest|financ|debt|income|earn|salary|million|budget|\\$|€',
    f: (p) =>
      table(p) +
      circle(200, 170, 125, p.l, 'opacity=".35"') +
      [
        [100, 4],
        [165, 7],
        [230, 10],
      ]
        .map((q) =>
          Array.from({ length: q[1] }, (_, i) => rect(q[0], 276 - i * 16, 60, 15, i % 2 ? p.c : p.b, 5)).join(
            '',
          ),
        )
        .join('') +
      line('M260 118V72', p.a, 6) +
      path('M260 92Q215 90 212 50Q258 50 260 92Z', p.a) +
      path('M260 80Q262 40 305 38Q305 80 260 80Z', p.b) +
      circle(325, 265, 26, p.c) +
      circle(325, 265, 17, 'none', `stroke="${p.d}" stroke-width="4"`),
  },
  desk: {
    k: 'business|startup|website|code|coding|program|app\\b|brand|online|launch|company|freelanc|youtube|channel|project|computer|boss',
    f: (p) =>
      table(p) +
      circle(95, 100, 40, p.c) +
      rect(100, 140, 200, 135, p.d, 10) +
      rect(111, 151, 178, 112, p.l, 3) +
      path('M111 232L160 195L200 215L289 165V263H111Z', p.b) +
      line('M111 232L160 195L200 215L280 170', p.a, 6) +
      path('M70 275H330L345 293H55Z', p.b) +
      path('M320 240H362V275Q362 290 341 290T320 275Z', p.l) +
      line('M362 250Q382 252 376 268T360 274', p.l, 5) +
      path('M35 245H72L66 292H41Z', p.c) +
      path('M53 246Q20 210 38 180Q56 200 53 246Q55 195 85 190Q88 225 53 246Z', p.b),
  },
  food: {
    k: 'eat|food|cook|diet|vegetab|nutrition|meal|vegan|bake|baking|recipe|restaurant',
    f: (p) =>
      rect(-400, -400, 1200, 1200, p.b) +
      circle(208, 212, 140, p.d, 'opacity=".2"') +
      circle(200, 200, 138, p.l) +
      circle(200, 200, 112, p.d) +
      circle(200, 200, 104, p.c) +
      path('M200 96A104 104 0 0 1 304 200Q250 210 200 200Q190 150 200 96Z', p.a) +
      path('M96 200A104 104 0 0 0 200 304Q212 250 200 200Q140 190 96 200Z', p.b) +
      [
        [135, 150],
        [160, 125],
        [165, 165],
      ]
        .map((q) => circle(q[0], q[1], 19, p.a) + circle(q[0] - 5, q[1] - 6, 5, p.l))
        .join('') +
      circle(250, 250, 33, p.l) +
      circle(250, 250, 16, p.c) +
      line('M368 110V290M356 110V150Q368 165 380 150V110', p.l, 8) +
      line('M32 110V290', p.l, 9) +
      path('M32 110Q8 130 22 180H32Z', p.l),
  },
  coffee: {
    k: 'coffee|cafe|morning|wake|routine|habit|journal|cozy|early',
    f: (p) =>
      table(p) +
      circle(285, 110, 55, p.c) +
      rect(70, 60, 8, 230, p.l, 0, 'opacity=".5"') +
      path('M110 190H270V245Q270 300 190 300T110 245Z', p.l) +
      path('M225 190H270V245Q270 300 190 300Q225 285 225 190Z', p.d, 'opacity=".12"') +
      line('M270 208Q318 206 308 240T262 262', p.l, 13) +
      `<ellipse cx="190" cy="190" rx="80" ry="15" fill="${p.d}"/><ellipse cx="190" cy="304" rx="118" ry="13" fill="${p.b}"/>` +
      line('M160 165Q145 140 162 120T160 78M205 165Q190 140 207 120T205 78', p.l, 7),
  },
  art: {
    k: 'art|paint|draw|creat|design|craft|photo|camera|hobby|film|movie|content',
    f: (p) =>
      table(p) +
      circle(200, 160, 120, p.c, 'opacity=".6"') +
      rect(85, 150, 230, 145, p.d, 18) +
      path('M155 150L170 118H230L245 150Z', p.d) +
      rect(85, 185, 230, 60, p.a) +
      circle(200, 218, 60, p.l) +
      circle(200, 218, 47, p.d) +
      circle(200, 218, 31, p.b) +
      circle(188, 204, 10, p.l) +
      rect(268, 162, 28, 14, p.c, 4) +
      rect(103, 138, 30, 14, p.b, 4),
  },
  music: {
    k: 'music|guitar|piano|sing|song|danc|concert|band|festival|dj\\b',
    f: (p) =>
      rect(-400, -400, 1200, 1200, p.c) +
      circle(210, 212, 140, p.d, 'opacity=".18"') +
      circle(200, 200, 138, p.d) +
      [118, 98, 78]
        .map((r) => circle(200, 200, r, 'none', `stroke="${p.l}" stroke-width="2" opacity=".35"`))
        .join('') +
      circle(200, 200, 52, p.a) +
      circle(200, 200, 8, p.l) +
      path('M200 200L280 88A138 138 0 0 1 320 133Z', p.l, 'opacity=".16"') +
      circle(345, 75, 24, p.b) +
      line('M345 75L352 200L290 262', p.l, 11) +
      rect(268, 250, 38, 20, p.b, 5, 'transform="rotate(-45 287 260)"'),
  },
  plant: {
    k: 'grow|plant|garden|green|patien|better|improve|develop|sustain|quit|stop|smok|new\\b|start',
    f: (p) =>
      table(p) +
      circle(200, 150, 110, p.c, 'opacity=".65"') +
      line('M200 230V95', p.d, 7) +
      path('M200 190Q120 195 95 125Q180 115 200 190Z', p.b) +
      path('M200 165Q280 165 308 92Q220 88 200 165Z', p.a) +
      path('M200 118Q155 85 180 35Q225 65 200 118Z', p.b) +
      path('M200 218Q265 225 290 175Q225 165 200 218Z', p.b) +
      path('M138 225H262L246 300H154Z', p.l) +
      rect(130, 212, 140, 24, p.l, 5) +
      path('M225 236H260L246 300H215Z', p.d, 'opacity=".14"'),
  },
  night: {
    k: 'sleep|rest\\b|dream|night|star|moon|screen|phone',
    f: (p) =>
      rect(-400, -400, 1200, 1200, p.d) +
      circle(210, 150, 72, p.c) +
      circle(240, 130, 62, p.d) +
      [
        [70, 90],
        [120, 190],
        [320, 80],
        [340, 220],
        [60, 250],
        [270, 250],
        [150, 50],
        [-60, 120],
        [460, 140],
        [200, -60],
        [90, -90],
      ]
        .map((q, i) =>
          path(
            `M${q[0]} ${q[1] - (i % 2 ? 9 : 14)}q3 ${i % 2 ? 7 : 11} ${i % 2 ? 9 : 14} ${i % 2 ? 9 : 14}q-${i % 2 ? 7 : 11} 3 -${i % 2 ? 9 : 14} ${i % 2 ? 9 : 14}q-3 -${i % 2 ? 7 : 11} -${i % 2 ? 9 : 14} -${i % 2 ? 9 : 14}q${i % 2 ? 7 : 11} -3 ${i % 2 ? 9 : 14} -${i % 2 ? 9 : 14}Z`,
            p.l,
          ),
        )
        .join('') +
      path('M-400 330Q0 270 200 325T800 300V800H-400Z', p.b) +
      path('M-400 365Q100 320 300 360T800 345V800H-400Z', p.a),
  },
  pet: {
    k: 'dog|cat\\b|pet|puppy|kitten|animal',
    f: (p) =>
      circle(200, 190, 140, p.c, 'opacity=".7"') +
      path('M95 420Q95 285 200 285T305 420V800H95Z', p.a) +
      path('M112 120Q60 130 68 225Q100 245 125 200Z', p.d) +
      path('M288 120Q340 130 332 225Q300 245 275 200Z', p.d) +
      `<ellipse cx="200" cy="195" rx="92" ry="100" fill="${p.a}"/><ellipse cx="200" cy="235" rx="52" ry="44" fill="${p.l}"/>` +
      circle(163, 175, 11, p.d) +
      circle(237, 175, 11, p.d) +
      `<ellipse cx="200" cy="215" rx="18" ry="13" fill="${p.d}"/>` +
      line('M200 228V244M180 248Q190 258 200 244Q210 258 220 248', p.d, 5) +
      rect(140, 292, 120, 16, p.b, 8) +
      circle(200, 315, 14, p.c),
  },
};
/* Icons for stickers: the pictures above without their backgrounds, and own versions where that is not enough */
const W = [60, 115, 170].map((y) => `M40 ${y}q35 -42 70 0t70 0t70 0t70 0`);
const ICONS = {
  swim: (p) => W.map((d) => line(d, p.a, 13)).join(''),
  mountain: (p) =>
    circle(75, 95, 34, p.c) +
    path('M60 260L170 110L225 185L285 65L400 260Z', p.a) +
    path('M285 65L318 121L296 138L280 116L260 136L252 131Z', p.l),
  city: (p) =>
    rect(60, 140, 75, 150, p.b) +
    rect(145, 70, 85, 220, p.a) +
    rect(240, 110, 80, 180, p.d) +
    [0, 1, 2, 3]
      .map((i) =>
        [0, 1]
          .map(
            (j) =>
              rect(162 + j * 30, 90 + i * 44, 18, 24, p.c) +
              (i < 3 ? rect(256 + j * 28, 130 + i * 44, 18, 24, p.c) : ''),
          )
          .join(''),
      )
      .join('') +
    rect(40, 284, 300, 12, p.d, 6),
  beach: (p) =>
    circle(110, 120, 48, p.c) +
    line('M255 280Q245 200 262 120', p.d, 13) +
    path(
      'M262 120Q202 70 147 115Q212 105 262 120Q232 130 194 185Q257 155 262 120Q277 155 330 170Q307 125 262 120Q312 90 347 110Q307 60 262 120Q262 75 222 50Q242 90 262 120',
      p.a,
    ) +
    path('M60 285Q200 235 340 285Z', p.l),
  night: (p) =>
    path('M215 60A95 95 0 1 0 300 210A80 80 0 0 1 215 60Z', p.c) +
    [
      [290, 90, 22],
      [335, 150, 14],
      [270, 150, 10],
    ]
      .map((q) => star(q[0], q[1], q[2], p.l))
      .join(''),
  pet: (p) =>
    path('M112 120Q60 130 68 225Q100 245 125 200Z', p.d) +
    path('M288 120Q340 130 332 225Q300 245 275 200Z', p.d) +
    `<ellipse cx="200" cy="195" rx="92" ry="100" fill="${p.a}"/><ellipse cx="200" cy="235" rx="52" ry="44" fill="${p.l}"/>` +
    circle(163, 175, 11, p.d) +
    circle(237, 175, 11, p.d) +
    `<ellipse cx="200" cy="215" rx="18" ry="13" fill="${p.d}"/>` +
    line('M200 228V244M180 248Q190 258 200 244Q210 258 220 248', p.d, 5),
  run: (p) =>
    circle(214, 150, 17, p.d) +
    line('M208 178L196 226', p.d, 24) +
    line('M206 182L238 204L256 188M202 184L172 200L164 224', p.d, 10) +
    line('M196 230L228 254L218 292M194 230L176 266L140 268', p.d, 13) +
    line('M70 180H135M50 210H120M75 240H125', p.a, 9),
  car: (p) =>
    PICTURES.car
      .f(p)
      .split('<')
      .filter((x) => !/x="-400"|M-400|M-60 370|cy="110"/.test(x))
      .join('<'),
};
/** Four-pointed star path. */
export const star = (x, y, r, f) =>
  path(
    `M${x} ${y - r}Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`,
    f,
  );
/** Background-free version of a picture, for stickers. */
export const icon = (n, p) =>
  ICONS[n]
    ? ICONS[n](p)
    : PICTURES[n].f(p).replace(/<(rect|path|circle)[^>]*?(\/>)/g, (m) => {
        if (/x="-400"|d="M-400/.test(m)) return '';
        const q = / r="(\d+)"/.exec(m);
        return q && +q[1] >= 85 && /opacity/.test(m) && !/stroke/.test(m) ? '' : m;
      });
