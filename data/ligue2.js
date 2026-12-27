/* Ligue 2 (D2) Côte d'Ivoire — standings entered by hand from the pictures the club sends.
   To update: change the numbers, `matchday` and `updated`, bump ?v= in ligue2.html, then push.
   Row = [club, logo file in img/clubs, played, goals for, goals against, points, places moved (+ up, - down)]
   A group with no rows shows "coming soon". */
window.USDI_LIGUE2 = {
  season: '2026 / 2027',
  updated: '2026-12-27',
  promoted: 1,     // first of each group goes up to Ligue 1
  relegated: 1,    // last of each group goes down to Ligue 3
  groups: [
    { id: 'A', matchday: 13, provisional: true, rows: [
      ['SC Gagnoa', 'sc-gagnoa', 12, 18, 11, 23, 0],
      ['FC OSA', 'fc-osa', 12, 14, 10, 21, 0],
      ['CO Bouaflé', 'co-bouafle', 13, 12, 11, 21, 4],
      ['AS Athletic', 'as-athletic', 12, 17, 13, 20, 0],
      ['AS Denguélé', 'as-denguele', 12, 15, 11, 20, -2],
      ['Africa Sports', 'africa-sports', 12, 14, 10, 20, -1],
      ['Don Koff FC', 'don-koff', 12, 19, 15, 18, -1],
      ['Leader Foot AC', 'leader-foot', 12, 16, 15, 16, 0],
      ['Leader Sporting Club Marcory', 'leader-marcory', 13, 10, 14, 16, 1],
      ["JAC d'Angré", 'jac-angre', 12, 17, 18, 13, -1],
      ['AS Divo', 'as-divo', 13, 11, 17, 12, 0],
      ['Sirocco FC', 'sirocco', 12, 14, 19, 10, 0],
      ['Lanfiara Sport', 'lanfiara', 12, 8, 14, 10, 0],
      ['AS Tanda', 'as-tanda', 13, 7, 14, 10, 0]
    ] },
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
