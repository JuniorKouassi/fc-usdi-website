/* ── USDI FC — Bilingual Engine (FR / EN) ── */

/* Season rolls over every 1 September (e.g. Oct 2026 -> "2026 / 2027") */
const SEASON = (function () {
  const now = new Date();
  const start = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  return start + ' / ' + (start + 1);
})();

const T = {
  fr: {
    /* Announce bar */
    'announce':           '🔔 Détection de talents 2026 — <a href="#club">Inscriptions ouvertes</a>',

    /* Nav */
    'nav.home':           'Accueil',
    'nav.news':           'Actualités',
    'nav.team':           'Équipe',
    'nav.players':        'Joueurs',
    'nav.results':        'Résultats',
    'nav.club':           'Club',
    'nav.contact':        'Contact',
    'nav.join':           'Rejoindre',
    'nav.shop':           'Boutique',

    /* Shop */
    'shop.hero.eye':      'Collection 2026',
    'shop.hero.title':    'BOUTIQUE<br/>OFFICIELLE',
    'shop.hero.sub':      'Maillots, t-shirts et accessoires USDI FC — portez les couleurs du club.',
    'shop.filter.all':    'Tous',
    'shop.filter.jersey': 'Maillots',
    'shop.filter.tshirt': 'T-Shirts',
    'shop.filter.training':'Entraînement',
    'shop.filter.acc':    'Accessoires',
    'shop.badge.new':     'NOUVEAU',
    'shop.badge.best':    'BEST SELLER',
    'shop.order':         'Commander',
    'shop.cta.title':     'Comment commander ?',
    'shop.cta.sub':       'Contactez-nous sur WhatsApp pour passer commande, connaître les disponibilités et les délais de livraison.',
    'shop.cta.btn':       'Commander sur WhatsApp →',
    'shop.p1.name':       'Maillot Domicile 2026',
    'shop.p2.name':       'Maillot Extérieur 2026',
    'shop.p3.name':       'T-Shirt Training',
    'shop.p4.name':       'Hoodie USDI FC',
    'shop.p5.name':       'Short d\'Entraînement',
    'shop.p6.name':       'Fanion USDI FC',
    'shop.p7.name':       'Veste de Survêtement',
    'shop.p8.name':       'Survêtement Complet',
    'shop.p9.name':       'Track Jacket Top',

    /* Hero */
    'hero.season':        '⚽ Saison ' + SEASON,
    'hero.title':         'ENSEMBLE<br /><em>ON VA</em><br />PLUS LOIN',
    'hero.subtitle':      'Club de Football · Centre de Formation · Détection de Talents',
    'hero.cta1':          '▶ Voir les temps forts',
    'hero.cta2':          'Prochains matchs',
    'hero.badge':         'UNION SPORTIVE<br />DE LA DIASPORA',
    'hero.last':          'Dernier résultat',
    'hero.prev':          'Résultat précédent',
    'hero.last.sub1':     'Amical · 1er Novembre 2026',
    'hero.last.sub2':     'Amical · 7 Octobre 2026',
    'hero.next':          'Prochain match',
    'hero.next.tbd':      'À déterminer',
    'hero.next.sub':      'Date à confirmer',
    'hero.champ':         'Championnat',
    'hero.champ.sub':     'Ligue 1 Côte d\'Ivoire',
    'hero.fam.title':     'Une famille,<br />trois équipes',
    'hero.fam.sub':       'Des jeunes du centre de formation jusqu\'aux seniors.',
    'hero.scroll':        'Faites défiler',
    'hero.ticket':        'Billetterie →',

    /* Ticker */
    'ticker.1': '<strong>USDI FC 3 – 1 AS Tanda</strong> · Ligue 1 J.18',
    'ticker.2': '<strong>Kouassi Méité</strong> — 18 buts cette saison',
    'ticker.3': '<strong>USDI Espoirs</strong> — Demi-finales U21',
    'ticker.4': '<strong>Détection de Talents 2026</strong> — Ouvert toute l\'année',
    'ticker.5': '<strong>Nouveau maillot 2026</strong> — noir &amp; or',

    /* News */
    'news.heading':       'Actualités',
    'news.viewall':       'Tout voir →',
    'tab.all':            'Tout',
    'tab.match':          'Match',
    'tab.club':           'Club',
    'tab.academy':        'Formation',
    'tab.gallery':        'Galerie',
    'news.featured.title':'USDI FC 1 – 1 BENFICA CI : Un match difficile',
    'news.featured.meta': '10 Mai 2026 · 5 min de lecture',
    /* News tags */
    'news.tag.transfer':  'Transfert',
    'news.tag.interview': 'Interview',
    'news.tag.academy':   'Académie',
    'news.tag.clubnews':  'Infos Club',
    'news.tag.match':     'Match',
    /* News titles & dates */
    'news.1.title': 'L\'USDI prête 5 joueurs en Division d\'honneur et de Ligue 2',
    'news.1.date':  '08 Mai 2025',
    'news.2.title': 'Coach Pacome Kaple : « Cette équipe peut accomplir quelque chose de spécial »',
    'news.2.date':  '06 Mai 2025',
    'news.3.title': 'L\'USDI bat le Stade d\'Abidjan 2-0',
    'news.3.date':  '04 Mai 2025',
    'news.4.title': 'L\'USDI FC annonce un nouveau partenariat avec la Direction Régionale des Sports',
    'news.4.date':  '01 Mai 2025',

    /* Sidebar */
    'sidebar.next':       'PROCHAIN MATCH',
    'sidebar.next.date':  'Date à confirmer',
    'sidebar.next.tbd':   'Prochain match à annoncer',
    'sheet.title':        'Fiches <span>techniques</span>',
    'sheet.sub':          'Les joueurs de l\'USDI FC en un coup d\'œil',
    'sheet.name':         'Nom',
    'sheet.height':       'Taille',
    'sheet.h.kone':       '1,82 m',
    'sheet.h.konan':      '1,68 m',
    'sheet.h.guede':      '1,86 m',
    'sheet.pos.st':       'Attaquant',
    'sheet.h.tapsoba':    '1,88 m',
    'sheet.h.diakite':    '1,79 m',
    'sheet.h.ramde':      '1,79 m',
    'sheet.traits':       'Qualités',
    'sheet.t.ramde':      'Technique, vif, endurant',
    'sheet.h.tra':        '1,80 m',
    'sheet.pos.w':        'Ailier droit et gauche',
    'sheet.t.tra':        'Rapidité, dribbles, accélération',
    'sheet.h.cisse':      '1,90 m',
    'sheet.t.cisse':      'Physique, saut, agressivité',
    'sheet.h.emou':       '1,79 m',
    'sheet.pos.lb':       'Latéral gauche',
    'sheet.pos.backs':    'Latéral gauche, latéral droit et défenseur central',
    'sheet.t.emou':       'Technique, rapide, offensif',
    'sheet.h.kouame':     '1,82 m',
    'sheet.pos.gk':       'Gardien de but',
    'sheet.t.kouame':     'Technique, excellent jeu de pieds, rapide',
    'sheet.h.kra':        '1,71 m',
    'sheet.t.kra':        'Clinique devant le but, vif, technique',
    'sheet.h.digbe':      '1,75 m',
    'sheet.t.digbe':      'Précision devant le but, technique, rapide',
    'sheet.h.yeboua':     '1,87 m',
    'sheet.t.yeboua':     'Physique, rapide, intelligent',
    'sheet.pos.cdm':      'Milieu défensif',
    'sheet.number':       'Dossard',
    'sheet.video':        'Voir la vidéo',
    'sheet.portfolio':    'Fiche joueur · Saison ' + SEASON,
    'sheet.keyfig':       'Chiffres clés',
    'sheet.pitch':        'Position sur le terrain',
    'sheet.main':         'Poste principal',
    'sheet.dir':          'Sens du jeu',
    'sheet.all':          'Voir tous les joueurs',
    'sheet.share':        'Partager',
    'sheet.search':       'Rechercher un joueur ou un poste…',
    'sheet.f.all':        'Tous',
    'sheet.f.gk':         'Gardiens',
    'sheet.f.def':        'Défenseurs',
    'sheet.f.mid':        'Milieux',
    'sheet.f.att':        'Attaquants',
    'sheet.none':         'Aucun joueur ne correspond à votre recherche.',
    'sheet.allplayers':   'Tous les joueurs',
    'nav.ligue1':          "Ligue 1",
    'l1.title':            "Ligue 1 <span>Côte d'Ivoire</span>",
    'l1.sub':              "Classement, résultats et prochains matchs de l'élite ivoirienne",
    'l1.season':           "Saison",
    'l1.matchday':         "Journée",
    'l1.updated':          "Mis à jour",
    'l1.tab.table':        "Classement",
    'l1.tab.results':      "Résultats",
    'l1.tab.next':         "Prochains matchs",
    'l1.table.title':      "Classement général",
    'l1.clubs':            "clubs",
    'l1.c.club':           "Club",
    'l1.c.p':              "J",
    'l1.c.w':              "G",
    'l1.c.d':              "N",
    'l1.c.l':              "P",
    'l1.c.goals':          "Buts",
    'l1.c.gd':             "Diff",
    'l1.c.pts':            "Pts",
    'l1.c.form':           "Forme",
    'l1.f.W':              "V",
    'l1.f.D':              "N",
    'l1.f.L':              "D",
    'l1.cl':               "Ligue des champions CAF",
    'l1.cc':               "Coupe de la Confédération CAF",
    'l1.formhint':         "Forme : 5 derniers matchs, le plus récent à droite",
    'l1.results.title':    "Derniers résultats",
    'l1.next.title':       "Prochains matchs",
    'l1.next.none':        "Le calendrier de la prochaine journée n'est pas encore publié.",
    'l1.loading':          "Chargement des données…",
    'l1.error':            "Les données ne sont pas disponibles pour le moment. Réessayez plus tard.",
    'l1.source':           "Données : TheSportsDB, mises à jour plusieurs fois par jour. Le classement est calculé à partir des résultats des matchs.",
    'sheet.prev':         'Précédent',
    'sheet.next':         'Suivant',
    'sheet.copy':         'Copier le lien',
    'sheet.back':         'Nos équipes',
    'sheet.pos.cam':      'Milieu offensif',
    'sheet.foot.right':   'Droit',
    'sheet.weight':       'Poids',
    'sheet.club':         'Club actuel',
    'sheet.pos':          'Poste',
    'sheet.foot':         'Pied fort',
    'sheet.tag.def':      'DÉFENSEUR',
    'sheet.pos.cb':       'Défenseur central',
    'sheet.foot.left':    'Gauche',
    'sidebar.ticket':     'Billetterie',
    'sidebar.standings':  'CLASSEMENT',
    'sidebar.join.title': 'REJOINDRE LE CLUB',
    'sidebar.join.text':  'Centre de formation ouvert. Détection de talents disponible pour tous profils.',
    'sidebar.apply':      'Postuler maintenant →',

    /* Stats */
    'stat.matches':       'Matchs joués',
    'stat.wins':          'Victoires',
    'stat.goals':         'Buts marqués',
    'stat.members':       'Membres',
    'stat.trophies':      'Trophées',

    /* Fixtures */
    'fixtures.heading':   'Résultats & <span>Matchs</span>',
    'fixtures.all':       'Voir sur YouTube →',
    'fixtures.swipe':     'Faites glisser pour voir plus',

    /* Spotlight */
    'spotlight.eye':      'Joueur du mois',
    'spotlight.detail':   'Attaquant · #9 · 18 buts cette saison',

    /* Players */
    'players.heading':    'Joueurs <span>Spotlight</span>',
    'players.all':        'Voir l\'effectif complet →',

    /* Club */
    'club.eyebrow':       'Qui sommes-nous',
    'club.title':         'Un club fondé sur<br /><em>l\'Opportunité</em>',
    'club.p1':            'Fondé en Côte d\'Ivoire, l\'USDI FC a été créé pour offrir aux jeunes footballeurs talentueux une véritable chance — un environnement professionnel, un encadrement de haut niveau, et un chemin clair vers une carrière dans le football.',
    'club.p2':            'Nous croyons que le talent est partout. Notre mission est de le découvrir, de le développer, et de le porter sur la scène mondiale.',
    'club.stat.teams':    'Équipes',
    'club.stat.players':  'Joueurs',
    'club.stat.founded':  'Fondé',
    'club.p1.title':      'Détection de Talents',
    'club.p1.text':       'Identification des talents bruts dans toutes les régions à travers des tournées de détection régulières et des essais ouverts.',
    'club.p2.title':      'Formation Professionnelle',
    'club.p2.text':       'Les joueurs bénéficient de programmes d\'entraînement quotidiens structurés, conçus par des entraîneurs certifiés UEFA.',
    'club.p3.title':      'Passerelles de Carrière',
    'club.p3.text':       'Création de liens entre les talents ivoiriens et les clubs de football à travers l\'Afrique et l\'Europe.',
    'club.p4.title':      'Communauté & Diaspora',
    'club.p4.text':       'Unir la diaspora ivoirienne autour d\'une passion partagée, de l\'investissement et de la fierté des talents locaux.',

    /* Newsletter */
    'newsletter.title':   'RESTEZ CONNECTÉ · NEWSLETTER USDI FC',
    'newsletter.sub':     'Recevez les actualités, résultats et événements du club directement dans votre boîte mail.',
    'newsletter.input':   'votre@email.com',
    'newsletter.btn':     'S\'inscrire →',

    /* Partners */
    'partners.heading':   'Nos <span>Partenaires</span>',

    /* Footer */
    'footer.brand':       'Club de football et centre de formation — construisons les champions de demain depuis la Côte d\'Ivoire. Ensemble, on va plus loin.',
    'footer.col1':        'Club',
    'footer.about':       'À propos',
    'footer.teams':       'Nos équipes',
    'footer.players':     'Joueurs',
    'footer.academy':     'Académie',
    'footer.staff':       'Staff technique',
    'footer.col2':        'Actualités',
    'footer.latest':      'Dernières news',
    'footer.results':     'Résultats',
    'footer.reports':     'Rapports de match',
    'footer.gallery':     'Galerie vidéo',
    'footer.col3':        'Contact',
    'footer.sponsor':     'Sponsoring',
    'footer.trials':      'Info détection',
    'footer.media':       'Relations presse',
    'footer.partner':     'Partenariats',
    'footer.copy':        '© 2026 Web Design Mindset. All rights reserved.',
    'footer.legal':       'Mentions légales',
    'footer.privacy':     'Politique de confidentialité',
    'footer.legal.title': 'Association sportive officiellement déclarée',
    'footer.legal.receipt': 'Récépissé de déclaration n° 0186/MIS/DGAT/DAG/SDVA, délivré le 7 juillet 2026 par le Ministère de l\'Intérieur et de la Sécurité',
    'footer.legal.jo':    'Publiée au Journal Officiel de la République de Côte d\'Ivoire n° 69 du 27 août 2026',

    /* Other pages */
    'page.teams.title':   'Nos <span>Équipes</span>',
    'page.teams.sub':     'Toutes les équipes USDI FC — des séniors à l\'académie',
    'page.players.title': 'Nos <span>Joueurs</span>',
    'page.players.sub':   'Découvrez les talents qui font la force de l\'USDI FC',
    'filter.all':         'Toutes',
    'filter.senior':      'Seniors',
    'filter.youth':       'Jeunes',
    'filter.academy':     'Académie',
    'filter.gk':          'Gardiens',
    'filter.def':         'Défenseurs',
    'filter.mid':         'Milieux',
    'filter.fwd':         'Attaquants',
    'search.teams':       'Rechercher une équipe...',
    'search.players':     'Rechercher un joueur...',
  },

  en: {
    /* Announce bar */
    'announce':           '🔔 Talent Detection 2026 — <a href="#club">Registrations open</a>',

    /* Nav */
    'nav.home':           'Home',
    'nav.news':           'News',
    'nav.team':           'Team',
    'nav.players':        'Players',
    'nav.results':        'Results',
    'nav.club':           'Club',
    'nav.contact':        'Contact',
    'nav.join':           'Join Us',
    'nav.shop':           'Shop',

    /* Shop */
    'shop.hero.eye':      '2026 Collection',
    'shop.hero.title':    'OFFICIAL<br/>STORE',
    'shop.hero.sub':      'USDI FC jerseys, t-shirts & accessories — wear the club colours.',
    'shop.filter.all':    'All',
    'shop.filter.jersey': 'Jerseys',
    'shop.filter.tshirt': 'T-Shirts',
    'shop.filter.training':'Training',
    'shop.filter.acc':    'Accessories',
    'shop.badge.new':     'NEW',
    'shop.badge.best':    'BEST SELLER',
    'shop.order':         'Order',
    'shop.cta.title':     'How to order?',
    'shop.cta.sub':       'Contact us on WhatsApp to place your order, check availability and delivery times.',
    'shop.cta.btn':       'Order on WhatsApp →',
    'shop.p1.name':       'Home Jersey 2026',
    'shop.p2.name':       'Away Jersey 2026',
    'shop.p3.name':       'Training T-Shirt',
    'shop.p4.name':       'USDI FC Hoodie',
    'shop.p5.name':       'Training Shorts',
    'shop.p6.name':       'USDI FC Pennant',
    'shop.p7.name':       'Track Jacket',
    'shop.p8.name':       'Track Jacket Full',
    'shop.p9.name':       'Track Jacket Top',

    /* Hero */
    'hero.season':        '⚽ Season ' + SEASON,
    'hero.title':         'TOGETHER<br /><em>WE GO</em><br />FURTHER',
    'hero.subtitle':      'Football Club · Training Centre · Talent Detection',
    'hero.cta1':          '▶ Watch highlights',
    'hero.cta2':          'Upcoming matches',
    'hero.badge':         'SPORTS UNION<br />OF THE DIASPORA',
    'hero.last':          'Last result',
    'hero.prev':          'Previous result',
    'hero.last.sub1':     'Friendly · 1 Nov 2026',
    'hero.last.sub2':     'Friendly · 7 Oct 2026',
    'hero.next':          'Next match',
    'hero.next.tbd':      'To be announced',
    'hero.next.sub':      'Date to be confirmed',
    'hero.champ':         'Championship',
    'hero.champ.sub':     'Ligue 1 Côte d\'Ivoire',
    'hero.fam.title':     'One family,<br />three teams',
    'hero.fam.sub':       'From our academy youngsters to the seniors.',
    'hero.scroll':        'Scroll',
    'hero.ticket':        'Tickets →',

    /* Ticker */
    'ticker.1': '<strong>USDI FC 3 – 1 AS Tanda</strong> · Ligue 1 J.18',
    'ticker.2': '<strong>Kouassi Méité</strong> — 18 goals this season',
    'ticker.3': '<strong>USDI Espoirs</strong> — U21 semi-finals',
    'ticker.4': '<strong>Talent Detection 2026</strong> — Open all year round',
    'ticker.5': '<strong>New kit 2026</strong> — black &amp; gold',

    /* News */
    'news.heading':       'News',
    'news.viewall':       'View all →',
    'tab.all':            'All',
    'tab.match':          'Match',
    'tab.club':           'Club',
    'tab.academy':        'Academy',
    'tab.gallery':        'Gallery',
    'news.featured.title':'USDI FC 1 – 1 BENFICA CI: A tough match',
    'news.featured.meta': '10 May 2026 · 5 min read',
    /* News tags */
    'news.tag.transfer':  'Transfer',
    'news.tag.interview': 'Interview',
    'news.tag.academy':   'Academy',
    'news.tag.clubnews':  'Club News',
    'news.tag.match':     'Match',
    /* News titles & dates */
    'news.1.title': 'USDI loans 5 players to Division d\'honneur and Ligue 2',
    'news.1.date':  '08 May 2025',
    'news.2.title': 'Coach Pacome Kaple: \'This squad can achieve something special\'',
    'news.2.date':  '06 May 2025',
    'news.3.title': 'USDI beat Stade d\'Abidjan 2-0',
    'news.3.date':  '04 May 2025',
    'news.4.title': 'FC USDI Announce New Partnership with Regional Sports Authority',
    'news.4.date':  '01 May 2025',

    /* Sidebar */
    'sidebar.next':       'NEXT MATCH',
    'sidebar.next.date':  'Date to be confirmed',
    'sidebar.next.tbd':   'Next match to be announced',
    'sheet.title':        'Player <span>profiles</span>',
    'sheet.sub':          'USDI FC players at a glance',
    'sheet.name':         'Name',
    'sheet.height':       'Height',
    'sheet.h.kone':       '1.82 m',
    'sheet.h.konan':      '1.68 m',
    'sheet.h.guede':      '1.86 m',
    'sheet.pos.st':       'Striker',
    'sheet.h.tapsoba':    '1.88 m',
    'sheet.h.diakite':    '1.79 m',
    'sheet.h.ramde':      '1.79 m',
    'sheet.traits':       'Strengths',
    'sheet.t.ramde':      'Technical, quick, high stamina',
    'sheet.h.tra':        '1.80 m',
    'sheet.pos.w':        'Right and left winger',
    'sheet.t.tra':        'Pace, dribbling, acceleration',
    'sheet.h.cisse':      '1.90 m',
    'sheet.t.cisse':      'Physical, jumping, aggressive',
    'sheet.h.emou':       '1.79 m',
    'sheet.pos.lb':       'Left back',
    'sheet.pos.backs':    'Left back, right back and center back',
    'sheet.t.emou':       'Technical, quick, attack-minded',
    'sheet.h.kouame':     '1.82 m',
    'sheet.pos.gk':       'Goalkeeper',
    'sheet.t.kouame':     'Technical, excellent footwork, quick',
    'sheet.h.kra':        '1.71 m',
    'sheet.t.kra':        'Clinical in front of goal, sharp, technical',
    'sheet.h.digbe':      '1.75 m',
    'sheet.t.digbe':      'Accurate in front of goal, technical, quick',
    'sheet.h.yeboua':     '1.87 m',
    'sheet.t.yeboua':     'Physical, quick, intelligent',
    'sheet.pos.cdm':      'Defensive midfielder',
    'sheet.number':       'Jersey number',
    'sheet.video':        'Watch video',
    'sheet.portfolio':    'Player profile · Season ' + SEASON,
    'sheet.keyfig':       'Key figures',
    'sheet.pitch':        'Position on the pitch',
    'sheet.main':         'Main position',
    'sheet.dir':          'Direction of play',
    'sheet.all':          'See all players',
    'sheet.share':        'Share',
    'sheet.search':       'Search a player or position…',
    'sheet.f.all':        'All',
    'sheet.f.gk':         'Goalkeepers',
    'sheet.f.def':        'Defenders',
    'sheet.f.mid':        'Midfielders',
    'sheet.f.att':        'Attackers',
    'sheet.none':         'No player matches your search.',
    'sheet.allplayers':   'All players',
    'nav.ligue1':          "Ligue 1",
    'l1.title':            "Ivory Coast <span>Ligue 1</span>",
    'l1.sub':              "Standings, results and upcoming matches of the Ivorian top flight",
    'l1.season':           "Season",
    'l1.matchday':         "Matchday",
    'l1.updated':          "Updated",
    'l1.tab.table':        "Standings",
    'l1.tab.results':      "Results",
    'l1.tab.next':         "Upcoming",
    'l1.table.title':      "League table",
    'l1.clubs':            "clubs",
    'l1.c.club':           "Club",
    'l1.c.p':              "P",
    'l1.c.w':              "W",
    'l1.c.d':              "D",
    'l1.c.l':              "L",
    'l1.c.goals':          "Goals",
    'l1.c.gd':             "GD",
    'l1.c.pts':            "Pts",
    'l1.c.form':           "Form",
    'l1.f.W':              "W",
    'l1.f.D':              "D",
    'l1.f.L':              "L",
    'l1.cl':               "CAF Champions League",
    'l1.cc':               "CAF Confederation Cup",
    'l1.formhint':         "Form: last 5 matches, most recent on the right",
    'l1.results.title':    "Latest results",
    'l1.next.title':       "Upcoming matches",
    'l1.next.none':        "The next matchday's schedule has not been published yet.",
    'l1.loading':          "Loading data…",
    'l1.error':            "The data is not available right now. Please try again later.",
    'l1.source':           "Data: TheSportsDB, updated several times a day. The table is calculated from the match results.",
    'sheet.prev':         'Previous',
    'sheet.next':         'Next',
    'sheet.copy':         'Copy link',
    'sheet.back':         'Our teams',
    'sheet.pos.cam':      'Attacking midfielder',
    'sheet.foot.right':   'Right',
    'sheet.weight':       'Weight',
    'sheet.club':         'Current team',
    'sheet.pos':          'Position',
    'sheet.foot':         'Best foot',
    'sheet.tag.def':      'DEFENDER',
    'sheet.pos.cb':       'Center back',
    'sheet.foot.left':    'Left',
    'sidebar.ticket':     'Tickets',
    'sidebar.standings':  'STANDINGS',
    'sidebar.join.title': 'JOIN THE CLUB',
    'sidebar.join.text':  'Training centre open. Talent detection available for all profiles.',
    'sidebar.apply':      'Apply now →',

    /* Stats */
    'stat.matches':       'Matches played',
    'stat.wins':          'Victories',
    'stat.goals':         'Goals scored',
    'stat.members':       'Members',
    'stat.trophies':      'Trophies',

    /* Fixtures */
    'fixtures.heading':   'Results & <span>Matches</span>',
    'fixtures.all':       'Watch on YouTube →',
    'fixtures.swipe':     'Swipe to see more',

    /* Spotlight */
    'spotlight.eye':      'Player of the month',
    'spotlight.detail':   'Forward · #9 · 18 goals this season',

    /* Players */
    'players.heading':    'Player <span>Spotlight</span>',
    'players.all':        'View full squad →',

    /* Club */
    'club.eyebrow':       'Who We Are',
    'club.title':         'A club built on<br /><em>Opportunity</em>',
    'club.p1':            'Founded in Côte d\'Ivoire, USDI FC was created to give gifted young footballers a genuine chance — a professional environment, top-level coaching, and a clear pathway to a career in football.',
    'club.p2':            'We believe talent is everywhere. Our mission is to find it, develop it, and bring it to the world stage.',
    'club.stat.teams':    'Teams',
    'club.stat.players':  'Players',
    'club.stat.founded':  'Founded',
    'club.p1.title':      'Talent Detection',
    'club.p1.text':       'Identifying raw talent across all regions through regular scouting tours and open trials.',
    'club.p2.title':      'Professional Training',
    'club.p2.text':       'Players receive structured daily training programmes designed by UEFA-certified coaches.',
    'club.p3.title':      'Career Pathways',
    'club.p3.text':       'Building bridges between local talent and football clubs across Africa and Europe.',
    'club.p4.title':      'Community & Diaspora',
    'club.p4.text':       'Uniting the diaspora through shared passion, investment, and pride in homegrown talent.',

    /* Newsletter */
    'newsletter.title':   'STAY CONNECTED · USDI FC NEWSLETTER',
    'newsletter.sub':     'Receive club news, results and events directly in your inbox.',
    'newsletter.input':   'your@email.com',
    'newsletter.btn':     'Subscribe →',

    /* Partners */
    'partners.heading':   'Our <span>Partners</span>',

    /* Footer */
    'footer.brand':       'Football club and training centre — building tomorrow\'s champions from Côte d\'Ivoire. Together, we go further.',
    'footer.col1':        'Club',
    'footer.about':       'About',
    'footer.teams':       'Our Teams',
    'footer.players':     'Players',
    'footer.academy':     'Academy',
    'footer.staff':       'Coaching Staff',
    'footer.col2':        'News',
    'footer.latest':      'Latest News',
    'footer.results':     'Results',
    'footer.reports':     'Match Reports',
    'footer.gallery':     'Video Gallery',
    'footer.col3':        'Contact',
    'footer.sponsor':     'Sponsorship',
    'footer.trials':      'Trial Info',
    'footer.media':       'Media Enquiries',
    'footer.partner':     'Partner With Us',
    'footer.copy':        '© 2026 Web Design Mindset. All rights reserved.',
    'footer.legal':       'Legal Notice',
    'footer.privacy':     'Privacy Policy',
    'footer.legal.title': 'Officially registered sports association',
    'footer.legal.receipt': 'Declaration receipt no. 0186/MIS/DGAT/DAG/SDVA, issued on 7 July 2026 by the Ministry of the Interior and Security',
    'footer.legal.jo':    'Published in the Official Gazette of the Republic of Côte d\'Ivoire no. 69 of 27 August 2026',

    /* Other pages */
    'page.teams.title':   'Our <span>Teams</span>',
    'page.teams.sub':     'All USDI FC squads — from senior side to the academy',
    'page.players.title': 'Our <span>Players</span>',
    'page.players.sub':   'Meet the talent powering USDI FC',
    'filter.all':         'All',
    'filter.senior':      'Senior',
    'filter.youth':       'Youth',
    'filter.academy':     'Academy',
    'filter.gk':          'Goalkeepers',
    'filter.def':         'Defenders',
    'filter.mid':         'Midfielders',
    'filter.fwd':         'Forwards',
    'search.teams':       'Search teams...',
    'search.players':     'Search players...',
  }
};

/* ── Core apply function ── */
function applyLang(lang) {
  const t = T[lang];
  if (!t) return;

  /* plain text */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (t[k] !== undefined) el.textContent = t[k];
  });

  /* inner HTML (bold, em, links, spans) */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.dataset.i18nHtml;
    if (t[k] !== undefined) el.innerHTML = t[k];
  });

  /* input placeholders */
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.dataset.i18nPh;
    if (t[k] !== undefined) el.placeholder = t[k];
  });

  /* html lang attribute */
  document.documentElement.lang = lang;

  /* switcher button highlight */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  /* persist */
  localStorage.setItem('usdilang', lang);

  /* re-render language-aware JS sections */
  if (window.renderFixtures) window.renderFixtures(lang);
}

function setLang(lang) { applyLang(lang); }

/* ── Boot on DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(localStorage.getItem('usdilang') || 'en');
});
