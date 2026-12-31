/* Ligue 3 (D3) Côte d'Ivoire — standings entered by hand from the screenshots the club sends.
   To update: change the numbers below and `updated`, then push.
   Row = [club, played, won, drawn, lost, goals for, goals against, points]
   Score of a match not known yet: put null, null for the goals and add the goal difference at the end. */
window.USDI_STANDINGS = {
  league: 'ligue3',
  season: '2026/27',
  updated: '2026-12-31',
  promoted: 1,     // top row of each group goes up (Accession)
  relegated: 1,    // bottom row of each group goes down (Relégation)
  groups: [
    { id: 'A', rows: [
      ['EFYM',                            9, 6, 2, 1, null, null, 20, 7],
      ['USC Bassam',                      9, 5, 3, 1, 15,  9, 18],
      ["US des Fermiers d'Agnibilékrou",  9, 4, 4, 1,  7,  3, 16],
      ['Ivoire Académie',                 9, 4, 2, 3, null, null, 14, 6],
      ['Espoir Koumassi',                 9, 3, 3, 3,  9, 12, 12],
      ['International Camdine Football',  9, 2, 5, 2,  9,  9, 11],
      ['Les Seraphins',                   9, 2, 3, 4,  6, 10,  9],
      ['FC Nanfana',                      9, 1, 4, 4,  4, 10,  7],
      ['Cosmos FC',                       9, 2, 1, 6, 10, 17,  7],
      ['Alliance',                        9, 1, 3, 5,  7, 10,  6]
    ]},
    { id: 'B', rows: [
      ['Casy Foot FC',                    9, 7, 1, 1, 19, 10, 22],
      ['Jcat',                            9, 4, 4, 1, 13,  6, 16],
      ['Aspea',                           8, 4, 2, 2,  9,  5, 14],
      ['Yopougon',                        9, 3, 4, 2, 10, 10, 13],
      ["Asi D'abengourou",                9, 3, 3, 3, 13, 11, 12],
      ['MSFC',                            9, 2, 4, 3,  8, 11, 10],
      ['Sacraboutou Sport',               9, 1, 5, 3,  6,  8,  8],
      ['Satellite FC',                    8, 2, 2, 4,  9, 11,  8],
      ['Shadrac FC',                      9, 1, 5, 3,  7, 11,  8],
      ['Songon FC',                       9, 1, 2, 6,  5, 16,  5]
    ]},
    { id: 'C', rows: [
      ['G 27 FC',                         9, 5, 2, 2, 15,  6, 17],
      ['Max United FC',                   9, 5, 2, 2, null, null, 17, 5],
      ['Académie Tuo',                    9, 4, 4, 1, 10,  5, 16],
      ["Real d'Abobo",                    9, 4, 2, 3, 10,  7, 14],
      ['Young Stallion FC',               9, 4, 2, 3, 12, 11, 14],
      ['ASC Bouaké',                      9, 4, 2, 3,  8, 10, 14],
      ['Espérance',                       9, 3, 4, 2, 14, 15, 13],
      ['Adfca',                           9, 2, 4, 3, 12, 14, 10],
      ['OC Taabo',                        9, 1, 1, 7,  3,  9,  4],
      ['FC Bintanan',                     9, 1, 1, 7, null, null,  4, -12]
    ]},
    { id: 'D', rows: [
      ['Gemelos FC',                      9, 6, 3, 0, 16,  4, 21],
      ['AS Lianes',                       9, 5, 3, 1, 12,  4, 18],
      ['Gbalet Sport',                    9, 5, 2, 2,  7,  5, 17],
      ['RC Daloa',                        9, 4, 3, 2, 10,  7, 15],
      ['ES Bafing',                       9, 4, 3, 2,  6,  4, 15],
      ['Ferke Abondance',                 9, 3, 2, 4,  8, 11, 11],
      ['Marahoue FC',                     9, 3, 0, 6,  7, 11,  9],
      ['Academy Kimbe',                   9, 2, 2, 5, 10, 14,  8],
      ['ZT FC',                           9, 2, 1, 6, 10, 12,  7],
      ['Asco',                            9, 1, 1, 7,  3, 17,  4]
    ]}
  ]
};
