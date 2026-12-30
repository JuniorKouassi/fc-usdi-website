/* Ligue 2 (D2) Côte d'Ivoire — standings entered by hand from the pictures the club sends.
   To update: change the numbers, `matchday` and `updated`, bump ?v= in ligue2.html, then push.
   Row = [club, logo file in img/clubs, played, goals for, goals against, points, places moved (+ up, - down)]
   A group with no rows shows "coming soon". */
window.USDI_LIGUE2 = {
  season: '2026 / 2027',
  updated: '2026-12-30',
  promoted: 1,     // first of each group goes up to Ligue 1
  relegated: 1,    // last of each group goes down to Ligue 3
  groups: [
    { id: 'A', matchday: 13, provisional: false, rows: [
      ['SC Gagnoa', 'sc-gagnoa', 13, 19, 11, 26, 0],
      ['FC OSA', 'fc-osa', 13, 15, 10, 24, 0],
      ['Africa Sports', 'africa-sports', 13, 15, 11, 21, 2],
      ['CO Bouaflé', 'co-bouafle', 13, 12, 11, 21, 3],
      ['AS Athletic', 'as-athletic', 13, 17, 14, 20, -1],
      ['AS Denguélé', 'as-denguele', 13, 16, 13, 20, -3],
      ['Leader Foot AC', 'leader-foot', 13, 19, 15, 19, 1],
      ['Don Koff FC', 'don-koff', 13, 19, 18, 18, -2],
      ['Leader Sporting Club Marcory', 'leader-marcory', 13, 10, 14, 16, 1],
      ["JAC d'Angré", 'jac-angre', 13, 17, 19, 13, -1],
      ['Sirocco FC', 'sirocco', 13, 16, 20, 13, 1],
      ['AS Divo', 'as-divo', 13, 11, 17, 12, -1],
      ['Lanfiara Sport', 'lanfiara', 13, 9, 15, 11, 0],
      ['AS Tanda', 'as-tanda', 13, 7, 14, 10, 0]
    ] },
    { id: 'B', matchday: 13, provisional: true, rows: [
      ['Siguilolo FC Séguéla', 'siguilolo', 13, 16, 9, 26, 0],
      ['WAC', 'wac', 13, 15, 6, 24, 1],
      ['Lys Sassandra FC', 'lys-sassandra', 13, 10, 9, 19, 2],
      ['Nour FC', 'nour', 13, 17, 12, 18, -2],
      ['2 Plateau FC', '2-plateau', 12, 13, 9, 18, -1],
      ['Issia Wazi', 'issia-wazi', 12, 9, 8, 17, 1],
      ['Séwé Sport', 'sewe-sport', 13, 17, 18, 16, 5],
      ['Agir FC', 'agir', 12, 10, 12, 15, 0],
      ['RFC Aboisso', 'rfc-aboisso', 12, 8, 15, 15, 2],
      ['Atlantis FC de Dimbokro', 'atlantis', 8, 12, 7, 14, -4],
      ['ES Bingerville', 'es-bingerville', 13, 7, 11, 13, 2],
      ['JAC de Zuénoula', 'jac-zuenoula', 12, 10, 17, 13, -3],
      ["Espérance d'Issia", 'esperance-issia', 13, 5, 13, 13, -3],
      ['Racing Club', 'racing-club', 13, 9, 12, 12, 0]
    ] }
  ]
};
