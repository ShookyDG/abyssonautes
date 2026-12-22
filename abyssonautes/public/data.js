// Données du jeu, partagées par le serveur et les écrans.
// Effets : [opération, valeur, répétitions]. h / b = bonus à marée haute / basse. x = carte à usage unique par combat.
export const HEROES = {
  maelle: { n: 'Maëlle', r: 'Harponneuse', d: 'Ferre les monstres, puis frappe fort.', hp: 68, col: '#e2654a', deck: ['frappe','frappe','frappe','frappe','garde','garde','garde','garde','ferrer','ligne'] },
  brann: { n: 'Brann', r: 'Scaphandrier', d: 'Encaisse et protège l’équipage.', hp: 76, col: '#d9a441', deck: ['frappe','frappe','frappe','frappe','garde','garde','garde','garde','casque','abri'] },
  yse: { n: 'Ysé', r: 'Électricienne', d: 'Touche tous les ennemis à la fois.', hp: 74, col: '#8fd14f', deck: ['frappe','frappe','frappe','frappe','garde','garde','garde','garde','arc','dynamo'] },
  tibor: { n: 'Tibor', r: 'Cuistot', d: 'Soigne, saumure et ralentit.', hp: 76, col: '#c78be0', deck: ['frappe','frappe','frappe','frappe','garde','garde','garde','garde','saumure','bouillon'] },
};
export const CARDS = {
  frappe: { n: 'Coup de gaffe', c: 1, fx: [['dmg', 6]] },
  garde: { n: 'Se cramponner', c: 1, fx: [['blk', 5]] },
  vase: { n: 'Vase', c: 1, x: 1, junk: 1, fx: [] },
  // Maëlle
  ferrer: { h: 'maelle', n: 'Ferrer', c: 1, s: 1, fx: [['dmg', 4], ['mark', 3]] },
  ligne: { h: 'maelle', n: 'Ligne tendue', c: 1, s: 1, fx: [['dmg', 3, 2]], hi: [['draw', 1]] },
  salve: { h: 'maelle', n: 'Salve de harpons', c: 2, fx: [['dmg', 4, 4]] },
  trident: { h: 'maelle', n: 'Trident', c: 2, fx: [['dmg', 14]], lo: [['mark', 4]] },
  plongeon: { h: 'maelle', n: 'Plongeon', c: 1, fx: [['dmg', 8]], hi: [['dmg', 6]] },
  appat: { h: 'maelle', n: 'Appât', c: 0, fx: [['mark', 3]], lo: [['draw', 1]] },
  filet: { h: 'maelle', n: 'Grand filet', c: 1, fx: [['markAll', 3], ['blk', 5]] },
  sang: { h: 'maelle', n: 'Goût du sel', c: 1, x: 1, fx: [['str', 2]] },
  treuil: { h: 'maelle', n: 'Treuil', c: 1, fx: [['dmg', 7], ['draw', 1]] },
  rage: { h: 'maelle', n: 'Traque', c: 2, x: 1, fx: [['pw_str', 1]] },
  baleinier: { h: 'maelle', n: 'Harpon géant', c: 3, fx: [['dmg', 26]], lo: [['oxy', 1]] },
  esquive: { h: 'maelle', n: 'Palmes vives', c: 1, fx: [['blk', 7]], hi: [['draw', 1]] },
  // Brann
  casque: { h: 'brann', n: 'Coup de casque', c: 1, s: 1, fx: [['dmg', 5], ['blk', 5]] },
  abri: { h: 'brann', n: 'Derrière moi !', c: 1, s: 1, fx: [['blkAlly', 9]] },
  ancre: { h: 'brann', n: 'Ancre', c: 2, fx: [['dmgBlk', 1]], lo: [['blk', 6]] },
  cloche: { h: 'brann', n: 'Cloche de plongée', c: 2, fx: [['blkAll', 8]], hi: [['draw', 1]] },
  rivets: { h: 'brann', n: 'Rivets', c: 1, fx: [['blk', 6], ['thorns', 2]] },
  lest: { h: 'brann', n: 'Semelles de plomb', c: 1, fx: [['blk', 9]], lo: [['blk', 4]] },
  belier: { h: 'brann', n: 'Bélier', c: 2, fx: [['dmg', 12], ['weak', 2]] },
  blindage: { h: 'brann', n: 'Blindage', c: 2, x: 1, fx: [['pw_blk', 5]] },
  chaine: { h: 'brann', n: 'Chaîne', c: 1, fx: [['dmgAll', 6]], lo: [['blk', 5]] },
  souffle: { h: 'brann', n: 'Détendeur', c: 0, x: 1, fx: [['oxy', 2]] },
  oursin: { h: 'brann', n: 'Armure d’oursin', c: 1, x: 1, fx: [['thorns', 4]] },
  sauvetage: { h: 'brann', n: 'Sauvetage', c: 1, fx: [['blkAlly', 7], ['healAlly', 3]] },
  // Ysé
  arc: { h: 'yse', n: 'Arc sous-marin', c: 1, s: 1, fx: [['dmgAll', 6]], lo: [['blk', 4]] },
  dynamo: { h: 'yse', n: 'Dynamo', c: 0, s: 1, fx: [['draw', 1]], hi: [['oxy', 1]] },
  foudre: { h: 'yse', n: 'Foudre de fond', c: 2, fx: [['dmgAll', 13]], hi: [['dmgAll', 4]] },
  grappe: { h: 'yse', n: 'Mines en grappe', c: 2, fx: [['dmgAll', 4, 3]] },
  court: { h: 'yse', n: 'Court-circuit', c: 1, fx: [['dmg', 9], ['weak', 1]] },
  bobine: { h: 'yse', n: 'Bobine', c: 2, x: 1, fx: [['pw_zap', 4]] },
  champ: { h: 'yse', n: 'Champ statique', c: 1, fx: [['blk', 8], ['weakAll', 1]] },
  surcharge: { h: 'yse', n: 'Surcharge', c: 1, fx: [['dmg', 16], ['hurt', 3]] },
  pile: { h: 'yse', n: 'Pile de secours', c: 1, x: 1, fx: [['oxy', 2], ['draw', 1]] },
  radar: { h: 'yse', n: 'Sonar', c: 1, fx: [['draw', 3]] },
  balise: { h: 'yse', n: 'Balise', c: 1, fx: [['markAll', 2]], lo: [['dmgAll', 5]] },
  isolant: { h: 'yse', n: 'Combinaison isolante', c: 1, fx: [['blk', 7]], lo: [['blk', 4]] },
  // Tibor
  saumure: { h: 'tibor', n: 'Saumure', c: 1, s: 1, fx: [['brine', 7]] },
  bouillon: { h: 'tibor', n: 'Bouillon chaud', c: 1, s: 1, x: 1, fx: [['healAlly', 6]] },
  marmite: { h: 'tibor', n: 'Marmite renversée', c: 2, fx: [['brineAll', 6]], hi: [['weakAll', 1]] },
  louche: { h: 'tibor', n: 'Coup de louche', c: 1, fx: [['dmg', 8]], lo: [['brine', 4]] },
  piment: { h: 'tibor', n: 'Piment des fonds', c: 1, x: 1, fx: [['strAll', 1]] },
  mariner: { h: 'tibor', n: 'Laisser mariner', c: 1, x: 1, fx: [['brineX', 2]] },
  tablier: { h: 'tibor', n: 'Tablier ciré', c: 1, fx: [['blk', 7], ['brine', 2]] },
  ragout: { h: 'tibor', n: 'Ragoût d’équipage', c: 2, x: 1, fx: [['healAll', 5]], lo: [['blkAll', 5]] },
  couteau: { h: 'tibor', n: 'Couteau à huîtres', c: 0, fx: [['dmg', 4]], hi: [['brine', 2]] },
  encre: { h: 'tibor', n: 'Encre de seiche', c: 1, fx: [['weakAll', 1], ['blk', 5]] },
  fermentation: { h: 'tibor', n: 'Fermentation', c: 2, x: 1, fx: [['pw_brine', 3]] },
  rations: { h: 'tibor', n: 'Rations', c: 1, fx: [['blkAlly', 6], ['draw', 1]] },
  // Communes à tous
  maree: { n: 'Renverser la marée', c: 0, x: 1, fx: [['tide', 1], ['draw', 1]] },
  bulle: { n: 'Bulle d’air', c: 0, fx: [['blk', 4]] },
  lampe: { n: 'Lampe frontale', c: 1, fx: [['draw', 2]], hi: [['blk', 4]] },
  fusee: { n: 'Fusée éclairante', c: 1, fx: [['dmgAll', 4], ['weakAll', 1]] },
  signal: { n: 'Signaux de main', c: 1, fx: [['blkAll', 5]] },
  dynamite: { n: 'Dynamite', c: 2, x: 1, fx: [['dmgAll', 18]] },
  bandage: { n: 'Bandage', c: 1, x: 1, fx: [['healAlly', 7]] },
  couteau2: { n: 'Lame de plongée', c: 1, fx: [['dmg', 7]], lo: [['dmg', 5]] },
};
export const RELICS = {
  perle: { n: 'Perle fendue', ic: '🦪', d: '+10 PV maximum', max: 10 },
  boussole: { n: 'Boussole noyée', ic: '🧭', d: 'Début de combat : pioche 2 cartes', start: [['draw', 2]] },
  soupape: { n: 'Soupape en laiton', ic: '⚙️', d: 'Début de combat : +1 oxygène', start: [['oxy', 1]] },
  corail: { n: 'Corail vif', ic: '🪸', d: 'Début de combat : 8 de coque', start: [['blk', 8]] },
  dent: { n: 'Dent de squale', ic: '🦷', d: 'Début de combat : +1 force', start: [['str', 1]] },
  epines: { n: 'Collier d’oursins', ic: '📿', d: 'Début de combat : 2 épines', start: [['thorns', 2]] },
  lune: { n: 'Pendentif de lune', ic: '🌙', d: 'Marée haute : 4 de coque', hi: [['blk', 4]] },
  sable: { n: 'Sablier de grève', ic: '⏳', d: 'Marée basse : 4 dégâts à tous les ennemis', lo: [['dmgAll', 4]] },
  the: { n: 'Thermos cabossé', ic: '🫖', d: 'Fin de combat : soigne 5 PV', win: 5 },
  sel: { n: 'Bloc de sel', ic: '🧂', d: 'Début de combat : 3 saumure à tous', start: [['brineAll', 3]] },
  bourse: { n: 'Bourse de cuir', ic: '👝', d: '+10 perles après chaque combat', gold: 10 },
  bouteille: { n: 'Double bouteille', ic: '🤿', d: 'Marée haute : pioche 1 carte', hi: [['draw', 1]] },
};
// Intentions : atk dégâts,coups · blk · str · weak · vase (cartes inutiles) · heal
export const FOES = {
  crabe: { n: 'Crabe ferraille', art: 'crab', hue: 18, hp: 24, p: [[['atk', 7]], [['blk', 6], ['atk', 4]]] },
  meduse: { n: 'Méduse lanterne', art: 'jelly', hue: 300, hp: 19, p: [[['atk', 5]], [['weak', 1], ['atk', 3]]] },
  piranha: { n: 'Poisson-rasoir', art: 'fish', hue: 200, hp: 17, p: [[['atk', 3, 2]], [['atk', 7]]] },
  oursinet: { n: 'Oursin rôdeur', art: 'urchin', hue: 270, hp: 21, thorns: 1, p: [[['atk', 6]], [['str', 1], ['blk', 4]]] },
  murene: { n: 'Murène voilée', art: 'eel', hue: 130, hp: 36, p: [[['atk', 11]], [['atk', 4, 2], ['weak', 1]]] },
  baudroie: { n: 'Baudroie menteuse', art: 'fish', hue: 40, hp: 40, p: [[['vase', 1], ['atk', 6]], [['atk', 13]]] },
  poulpe: { n: 'Poulpe pilleur', art: 'squid', hue: 350, hp: 38, p: [[['atk', 3, 3]], [['blk', 10]], [['atk', 12]]] },
  nautile: { n: 'Nautile sourd', art: 'shell', hue: 25, hp: 42, p: [[['blk', 9], ['atk', 6]], [['str', 2]], [['atk', 9]]] },
  spectre: { n: 'Noyé errant', art: 'jelly', hue: 170, hp: 50, p: [[['weak', 2], ['atk', 7]], [['atk', 15]]] },
  legion: { n: 'Banc affamé', art: 'fish', hue: 350, hp: 46, p: [[['atk', 4, 4]], [['str', 2], ['blk', 8]]] },
  veruge: { n: 'Ver des évents', art: 'eel', hue: 10, hp: 58, p: [[['atk', 17]], [['vase', 2]], [['atk', 6, 2]]] },
  colosse: { n: 'Crabe basalte', art: 'crab', hue: 240, hp: 60, p: [[['blk', 14], ['atk', 8]], [['atk', 18]]] },
  // Prédateurs
  mante: { n: 'Mante-marteau', art: 'crab', hue: 95, elite: 1, hp: 62, p: [[['atk', 6, 2]], [['atk', 14]], [['blk', 10], ['str', 2]]] },
  reine: { n: 'Reine méduse', art: 'jelly', hue: 330, elite: 1, hp: 58, p: [[['weak', 2], ['atk', 7]], [['vase', 1], ['atk', 9]], [['atk', 5, 3]]] },
  gueule: { n: 'Gueule sans fond', art: 'eel', hue: 280, elite: 1, hp: 108, p: [[['atk', 17]], [['heal', 12], ['atk', 7]], [['atk', 7, 2]]] },
  amiral: { n: 'Seiche amirale', art: 'squid', hue: 210, elite: 1, hp: 104, p: [[['vase', 2], ['blk', 12]], [['atk', 6, 3]], [['atk', 18]]] },
  veuve: { n: 'Oursin veuve', art: 'urchin', hue: 0, elite: 1, hp: 150, thorns: 3, p: [[['atk', 12]], [['atk', 7, 3]], [['str', 3], ['blk', 14]]] },
  // Boss : q = attaques sous la moitié des PV
  boss1: { n: 'Grand-Mère Pince', art: 'crab', hue: 0, boss: 1, hp: 128, say: 'Sa carapace s’ouvre : elle devient enragée !', p: [[['blk', 10], ['atk', 8]], [['atk', 14]], [['atk', 5, 2], ['weak', 1]]], q: [[['atk', 7, 2]], [['atk', 19]], [['str', 2], ['blk', 8]]] },
  boss2: { n: 'L’Horloger des courants', art: 'shell', hue: 45, boss: 1, hp: 215, say: 'Il remonte ses rouages : la marée s’emballe !', p: [[['atk', 15]], [['vase', 1], ['atk', 10]], [['blk', 16], ['str', 1]]], q: [[['tide', 1], ['atk', 7, 2]], [['atk', 21]], [['weak', 2], ['blk', 12]]] },
  boss3: { n: 'Celle qui dort dessous', art: 'squid', hue: 285, boss: 1, hp: 280, say: 'Elle ouvre les yeux. Tous ses yeux.', p: [[['atk', 6, 3]], [['vase', 2], ['atk', 10]], [['atk', 21]], [['str', 2], ['blk', 18]]], q: [[['atk', 5, 5]], [['heal', 15], ['weak', 2]], [['atk', 24]]] },
};
export const ZONES = [
  { n: 'Le Récif des épaves', foes: ['crabe', 'meduse', 'piranha', 'oursinet'], elites: ['mante', 'reine'], boss: 'boss1' },
  { n: 'La Forêt sans lumière', foes: ['murene', 'baudroie', 'poulpe', 'nautile'], elites: ['gueule', 'amiral'], boss: 'boss2' },
  { n: 'La Fosse', foes: ['spectre', 'legion', 'veruge', 'colosse'], elites: ['veuve', 'gueule'], boss: 'boss3' },
];
export const NODES = {
  combat: { n: 'Combat', ic: '⚔️', d: 'Carte et perles' },
  elite: { n: 'Prédateur', ic: '💀', d: 'Difficile, donne une relique' },
  camp: { n: 'Poche d’air', ic: '🔥', d: 'Se soigner ou améliorer une carte' },
  epave: { n: 'Épave', ic: '⚓', d: 'Un choix à faire, parfois risqué' },
  shop: { n: 'Comptoir', ic: '🐚', d: 'Dépenser ses perles' },
  boss: { n: 'Boss', ic: '👁️', d: 'Le gardien de la zone' },
};
export const EVENTS = [
  { n: 'Un coffre couvert d’algues', d: 'Quelque chose bouge à l’intérieur.', o: [{ t: 'L’ouvrir : une relique, −12 PV', relic: 1, hp: -12 }, { t: 'Prendre les perles autour : +35', gold: 35 }, { t: 'Passer son chemin' }] },
  { n: 'La cuisine du paquebot', d: 'Le garde-manger est resté au sec.', o: [{ t: 'Manger : +18 PV', hp: 18 }, { t: 'Festin : +6 PV maximum', max: 6 }, { t: 'Vendre les conserves : +40 perles', gold: 40 }] },
  { n: 'Le carnet du capitaine', d: 'Des techniques de combat, à moitié effacées.', o: [{ t: 'Étudier : améliore une carte au hasard', up: 1 }, { t: 'Oublier : retire un Coup de gaffe', rm: 'frappe' }, { t: 'Oublier : retire un Se cramponner', rm: 'garde' }] },
  { n: 'Une voix dans le tuyau', d: 'Elle propose un marché.', o: [{ t: 'Accepter : −8 PV max, une relique', max: -8, relic: 1 }, { t: 'Négocier : −6 PV, 2 améliorations', hp: -6, up: 2 }, { t: 'Boucher le tuyau : +10 PV', hp: 10 }] },
];
const T = {
  dmg: (n, x) => `Inflige ${n}${x > 1 ? ` × ${x}` : ''}`, dmgAll: (n, x) => `Inflige ${n}${x > 1 ? ` × ${x}` : ''} à tous`,
  dmgBlk: () => 'Inflige autant que votre coque', blk: n => `+${n} coque`, blkAlly: n => `+${n} coque à un équipier`, blkAll: n => `+${n} coque à tout l’équipage`,
  healAlly: n => `Soigne ${n} PV à un équipier`, healAll: n => `Soigne ${n} PV à tout l’équipage`, draw: n => `Pioche ${n}`, oxy: n => `+${n} oxygène`,
  str: n => `+${n} force`, strAll: n => `+${n} force à tout l’équipage`, thorns: n => `+${n} épines`, mark: n => `Ferré ${n}`, markAll: n => `Ferré ${n} à tous`,
  brine: n => `Saumure ${n}`, brineAll: n => `Saumure ${n} à tous`, brineX: n => `Saumure × ${n}`, weak: n => `Engourdi ${n}`, weakAll: n => `Engourdi ${n} à tous`,
  hurt: n => `Perdez ${n} PV`, tide: () => 'Inverse la marée', pw_str: n => `Chaque tour : +${n} force`, pw_blk: n => `Chaque tour : +${n} coque`,
  pw_zap: n => `Chaque tour : ${n} dégâts à tous`, pw_brine: n => `Chaque tour : saumure ${n} à tous`,
};
export const fxText = fx => fx.map(([o, n, x]) => T[o](n, x)).join('. ');
// Amélioration : règle unique, appliquée au premier effet.
const BIG = { dmg: 3, dmgAll: 3, blk: 3, blkAlly: 4, blkAll: 3, healAlly: 3, healAll: 3, brine: 3, brineAll: 2, pw_zap: 2, pw_blk: 2 };
export function card(k, u) {
  const d = CARDS[k]; if (!u || d.junk) return d;
  const fx = d.fx.map(f => [...f]); let c = d.c;
  if (['dmgBlk', 'tide', 'brineX'].includes(fx[0][0])) { if (c > 0) c--; else fx[1][1]++; }
  else fx[0][1] += fx[0][2] > 1 ? 2 : BIG[fx[0][0]] || 1;
  return { ...d, n: d.n + ' +', c, fx };
}
const E1 = ['dmg', 'mark', 'brine', 'weak', 'dmgBlk', 'brineX'], A1 = ['blkAlly', 'healAlly'];
export function target(d) {
  const all = [...d.fx, ...(d.hi || []), ...(d.lo || [])].map(f => f[0]);
  return all.some(o => E1.includes(o)) ? 'foe' : all.some(o => A1.includes(o)) ? 'ally' : null;
}
