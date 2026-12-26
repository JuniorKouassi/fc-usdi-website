/* Ligue 2 (D2) Côte d'Ivoire — standings entered by hand from the pictures the club sends.
   To update: change the numbers, `matchday` and `updated`, bump ?v= in ligue2.html, then push.
   Row = [club, logo file in img/clubs, played, goals for, goals against, points, places moved (+ up, - down)]
   A group with no rows shows "coming soon". */
window.USDI_LIGUE2 = {
  season: '2026 / 2027',
  updated: '2026-12-26',
  groups: [
    { id: 'A', matchday: null, provisional: false, rows: [] },
    { id: 'B', matchday: 13, provisional: true, rows: [
      ['WAC',                    'wac',             13, 15,  6, 24,  1],
      ['Siguilolo FC Séguéla',   'siguilolo',       12, 15,  9, 23, -1],
      ['Lys Sassandra FC',       'lys-sassandra',   13, 10,  9, 19,  2],
      ['Nour FC',                'nour',            12, 17, 11, 18, -1],
      ['2 Plateau FC',           '2-plateau',       12, 13,  9, 18, -1],
      ['Issia Wazi',             'issia-wazi',      12,  9,  8, 17,  0],
      ['Séwé Sport',             'sewe-sport',      13, 17, 18, 16,  2],
      ['Agir FC',                'agir',            12, 10, 12, 15,  0],
      ['Atlantis FC de Dimbokro','atlantis',         8, 12,  7, 14, -2],
      ['ES Bingerville',         'es-bingerville',  12,  7, 10, 13,  0],
      ['JAC de Zuénoula',        'jac-zuenoula',    11,  9, 15, 13,  0],
      ["Espérance d'Issia",      'esperance-issia', 13,  5, 13, 13,  0],
      ['RFC Aboisso',            'rfc-aboisso',     11,  7, 15, 12,  0],
      ['Racing Club',            'racing-club',     12,  7, 11,  9,  0]
    ] }
  ]
};
