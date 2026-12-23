import { BILLETTERIE, INSTAGRAM, LINKEDIN, SITE } from '../app/_site/liens';
import { PARTAGE_2027 } from '../app/_site/Tete';

// La soirée du 18 mars 2027 : horaires, tarifs et données structurées. Écrits
// une seule fois, ici : l'accueil et le programme les lisent. Restent à part,
// à retoucher à la main si un horaire bouge : la FAQ, app/_site/Agenda.tsx et
// public/assets/agenda/tedxuttroyes-2027.ics.

const JOUR = '2027-03-18';

// L'instant exact d'une étape, pour <time dateTime> (Troyes est encore en
// heure d'hiver le 18 mars).
export const instant = (heure: string) => `${JOUR}T${heure.replace('h', ':')}:00+01:00`;

export type Etape = {
  heure: string;
  titre: string;
  // La version courte de l'accueil.
  resume: string;
  // Ce que l'on y vit, sur la page programme.
  recit: string;
  vip?: boolean;
};

export const DEROULE: readonly Etape[] = [
  {
    heure: '18h00',
    titre: "L'Avant-Scène",
    resume: "La soirée commence ici, en grand. Rencontres dans le hall : associations de l'UTT, entreprises (CV, stages, alternances), cocktail d'accueil et photo booth.",
    recit: "La soirée commence ici, en grand. Votre billet est contrôlé, votre manteau est au vestiaire. Dans le hall, vous rencontrez les associations de l'UTT, des talents, des projets ambitieux, des chercheurs, des doctorants et des entreprises, pour parler CV, stages et alternances. Un cocktail d'accueil et un photo booth vous attendent.",
  },
  {
    heure: '19h30',
    titre: 'La 10e édition entre en scène',
    resume: "Le thème est posé : franchir ou s'adapter\u00a0?",
    recit: "Vous prenez place, la salle s'éteint. Le thème est posé : franchir ou s'adapter\u00a0?",
  },
  {
    heure: '19h45',
    titre: 'Première session',
    resume: 'Trois premiers talks, de 18 minutes maximum chacun.',
    recit: 'Trois talks de 18 minutes maximum. À chaque fois, une personne seule en scène et une idée à emporter.',
  },
  {
    heure: '20h50',
    titre: 'Entracte',
    resume: "Trente minutes aux couleurs de l'UTT et de Troyes, avec une surprise.",
    recit: "Trente minutes qui mettent l'UTT et Troyes à l'honneur. Une surprise vous y attend : nous n'en dirons pas plus.",
  },
  {
    heure: '21h20',
    titre: 'Seconde session',
    resume: 'Trois nouveaux talks, pour finir de faire le tour de la ligne.',
    recit: "Trois nouveaux talks, jusqu'à 22h30 environ. De quoi changer d'avis, ou affûter le vôtre.",
  },
  {
    heure: '22h30',
    titre: 'Pot VIP',
    resume: "Un échange avec les speakers autour d'un verre, réservé aux billets VIP.",
    recit: "Vous échangez avec les speakers autour d'un verre. Ce moment est réservé aux billets VIP.",
    vip: true,
  },
];

// Les tarifs, en euros, tels que réglés sur Billetweb le 2026-12-23. Quand la
// prévente d'un billet se termine, retirer sa ligne « prevente » : la page
// n'affiche plus que le prix normal. Le billet « Étudiant Cotisant BDE »
// est masqué sur Billetweb, et c'est normal : la réduction s'y applique toute
// seule au moment du paiement.
export type Tarif = { nom: string; prix: number; prevente?: number; condition?: string };

export const TARIFS: readonly { groupe: string; detail: string; vip?: boolean; billets: readonly Tarif[] }[] = [
  {
    groupe: 'Classique',
    detail: "L'Avant-Scène, les six talks et l'entracte.",
    billets: [
      { nom: 'Étudiant boursier', prix: 3, condition: '100 places, sur justificatif' },
      { nom: 'Étudiant', prix: 8, prevente: 5, condition: "Carte étudiante demandée à l'entrée" },
      { nom: 'Étudiant cotisant BDE UTT', prix: 5, condition: 'Réduction appliquée automatiquement au moment du paiement' },
      { nom: 'Plein tarif', prix: 13, prevente: 10 },
    ],
  },
  {
    groupe: 'VIP',
    detail: 'Toute la soirée, puis le pot avec les speakers à 22h30. Places limitées.',
    vip: true,
    billets: [
      { nom: 'Étudiant VIP', prix: 15, prevente: 12, condition: "Carte étudiante demandée à l'entrée" },
      { nom: 'Plein tarif VIP', prix: 25, prevente: 20 },
    ],
  },
];

const PRIX = TARIFS.flatMap((g) => g.billets.flatMap((b) => [b.prix, b.prevente ?? b.prix]));

// Un seul événement pour les moteurs : l'accueil et le programme portent le
// même @id, ils décrivent la même soirée et non deux.
export const EVENEMENT = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  '@id': `${SITE}/#evenement-2027`,
  name: "TEDxUTTroyes 2027 : Franchir ou s'adapter ?",
  description: "10e édition de TEDxUTTroyes autour du thème de la limite : franchir ou s'adapter ? La soirée commence à 18h00 avec une grande Avant-Scène (rencontres, cocktail d'accueil, photo booth), suivie de six talks en deux sessions et d'un entracte au Centre de Congrès de l'Aube, à Troyes.",
  url: `${SITE}/`,
  inLanguage: 'fr',
  startDate: instant('18h00'),
  doorTime: instant('18h00'),
  endDate: '2027-03-19T00:00:00+01:00',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: "Centre de Congrès de l'Aube",
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2 rue Pierre Labonde',
      addressLocality: 'Troyes',
      postalCode: '10000',
      addressCountry: 'FR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 48.298433, longitude: 4.077912 },
  },
  image: [SITE + PARTAGE_2027.image],
  organizer: { '@type': 'Organization', name: 'TEDxUTTroyes', url: `${SITE}/`, sameAs: [INSTAGRAM, LINKEDIN] },
  offers: {
    '@type': 'AggregateOffer',
    url: BILLETTERIE,
    priceCurrency: 'EUR',
    lowPrice: Math.min(...PRIX),
    highPrice: Math.max(...PRIX),
    availability: 'https://schema.org/InStock',
  },
  maximumAttendeeCapacity: 750,
};
