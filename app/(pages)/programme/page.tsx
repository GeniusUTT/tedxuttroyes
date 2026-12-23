import { DEROULE, EVENEMENT, instant, TARIFS } from '../../../contenu/soiree';
import { Agenda } from '../../_site/Agenda';
import { Cadre } from '../../_site/Cadre';
import { BILLETTERIE, CONTACT, INSTAGRAM } from '../../_site/liens';
import { JsonLd, PARTAGE_2027, Tete } from '../../_site/Tete';

// La soirée, racontée étape par étape. Horaires et tarifs viennent de
// contenu/soiree.ts. La frise (.soir) reprend les pastilles de l'accueil
// (.tl-row, .tl-dot) : sur téléphone line.js les allume au passage du trait,
// en bureau c'est main.js qui fait progresser la ligne le long de la frise.
//
// Pas d'invitation Instagram ici : elle occupe le bas de l'écran, où vit le
// bouton de réservation du téléphone (.resa-fixe). C'est le bouton de l'appel
// final lui-même, collant et non fixe : il attend au bas de l'écran puis se
// pose à sa place, sous le titre. Il n'y en a donc jamais deux. La prise de la
// ligne est un repère immobile (.resa-prise), mesuré à la place du bouton.
//
// Toutes les photos sont des archives de TEDxUTTroyes, en variantes réduites
// dans /assets/img/programme/.

const NOUVELLE_FENETRE = <span className="visually-hidden"> (nouvelle fenêtre)</span>;
const ITINERAIRE = "https://www.google.com/maps/dir/?api=1&destination=Centre+de+Congr%C3%A8s+de+l%27Aube%2C+2+rue+Pierre+Labonde%2C+10000+Troyes";

type Photo = { nom: string; alt: string };

function Archive({ nom, alt, sizes }: Photo & { sizes: string }) {
  const src = `/assets/img/programme/${nom}`;
  return <img src={`${src}-960.webp`} srcSet={`${src}-480.webp 480w, ${src}-960.webp 960w`} sizes={sizes} alt={alt} width="960" height="640" loading="lazy" />;
}

// La photo d'une étape, par heure. L'Avant-Scène et le pot VIP n'en ont pas :
// aucune archive ne les montre encore.
const PHOTOS: Record<string, Photo> = {
  '19h30': { nom: 'ouverture', alt: "La scène de l'édition 2024, vue depuis la salle" },
  '19h45': { nom: 'talk-1', alt: "Un talk de l'édition 2023" },
  '20h50': { nom: 'public', alt: "Le public de l'édition 2024 dans l'auditorium" },
  '21h20': { nom: 'talk-2', alt: "Un talk de l'édition 2024" },
};

const PREUVES: readonly Photo[] = [
  { nom: 'salle', alt: "L'auditorium plongé dans le noir, édition 2024" },
  { nom: 'plateau', alt: "La scène et son tapis rouge, édition 2023" },
  { nom: 'equipe', alt: "Une membre de Genius UTT face à la salle, édition 2023" },
];

const AVANT_SCENE = [
  { titre: 'Rencontrer', texte: "Une association qui vous ressemble, un chercheur passionné, peut-être votre prochain stage : ici, la conversation s'engage facilement." },
  { titre: 'Découvrir', texte: "Des talents et des projets nés tout près de vous, présentés par celles et ceux qui les portent." },
  { titre: 'Déguster', texte: "Un verre à la main, on parle plus volontiers à des inconnus. Le cocktail est là pour ça." },
  { titre: 'Garder un souvenir', texte: "Venez à deux, en famille ou entre collègues : le photo booth se charge de la preuve." },
] as const;

// La largeur des barres d'embargo : arbitraire, elle ne dit rien des noms.
const EMBARGOS = [['4.5ch', '7ch'], ['6ch', '5ch'], ['5ch', '8.5ch'], ['7.5ch', '4ch'], ['5.5ch', '6.5ch'], ['4ch', '9ch']] as const;

export default function Programme() {
  return (
    <Cadre actif={{ rubrique: "/programme/", courant: "page" }} invitation={false}>
      <Tete
        titre="Programme de la soirée du 18 mars 2027 | TEDxUTTroyes"
        description="Jeudi 18 mars 2027 à Troyes : la soirée commence à 18h00 avec une grande Avant-Scène, puis six talks et un entracte surprise. Déroulé, tarifs, accès."
        chemin="/programme/"
        partage={{ ...PARTAGE_2027, description: "La soirée commence à 18h00 avec une grande Avant-Scène : rencontres, cocktail, photo booth. Six talks suivent dès 19h45." }}
      />
      <JsonLd donnees={EVENEMENT} />

      <div className="hero hero--soiree">
        <div className="hero-bg" aria-hidden="true"> <img src="/assets/img/programme/scene-1400.webp" srcSet="/assets/img/programme/scene-800.webp 800w, /assets/img/programme/scene-1400.webp 1400w" sizes="100vw" alt="" width="1400" height="933" fetchPriority="high" /> </div>
        <div className="inner">
          <p className="cote a a1">10e édition</p>
          <div className="sec-body">
            <h1 className="page-title a a2">Une soirée pour questionner vos limites</h1>
            <p className="soiree-date a a3"><time dateTime={instant('18h00')}>Jeudi 18 mars 2027</time>, de 18h00 à 22h30<br />Centre de Congrès de l'Aube, Troyes</p>
            <p className="lead a a4">Tout commence à 18h00 avec une grande Avant-Scène : rencontres, cocktail et photo booth. Puis six talks, et une salle entière qui se pose la même question que vous.</p>
            <div className="actions a a5">
              <a className="btn btn--primary" href={BILLETTERIE} target="_blank" rel="noopener">Réserver ma place{NOUVELLE_FENETRE}</a>
              <a className="btn btn--ghost" href="#deroule">Voir le déroulé</a>
            </div>
          </div>
        </div>
      </div>

      <div className="soiree">
        <section className="sec" aria-labelledby="titre-theme">
          <div className="inner">
            <p className="cote">Le thème</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-theme">La limite : franchir ou s'adapter&nbsp;?</h2>
              <p className="lead">Certaines limites se franchissent : l'exploration, la recherche et l'innovation en vivent. Avec d'autres, il faut composer : le climat, les ressources, nos modes de vie. Et les vôtres&nbsp;?</p>
            </div>
          </div>
        </section>

        <section className="sec sec--alt" id="deroule" aria-labelledby="titre-deroule">
          <div className="inner">
            <p className="cote">Le déroulé</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-deroule">Votre soirée, heure par heure</h2>
              <ol className="soir">
                {DEROULE.map((e) => {
                  const photo = PHOTOS[e.heure];
                  return (
                    <li className={photo ? 'tl-row soir-etape' : 'tl-row soir-etape soir-etape--texte'} key={e.heure}>
                      <span className="tl-dot" aria-hidden="true" />
                      <div className="soir-texte">
                        <time className="soir-heure" dateTime={instant(e.heure)}>{e.heure}</time>
                        <h3 className="h-md">{e.titre}{e.vip && <> <span className="badge-vip">Billets VIP</span></>}</h3>
                        <p>{e.recit}</p>
                      </div>
                      {photo && <figure className="soir-photo"><Archive {...photo} sizes="(min-width: 1024px) 380px, (min-width: 700px) 300px, 90vw" /></figure>}
                    </li>
                  );
                })}
              </ol>
              <p className="notice">Horaires indicatifs, confirmés à l'approche du 18 mars.</p>
            </div>
          </div>
        </section>

        <section className="sec avant-scene" id="avant-scene" aria-labelledby="titre-avant-scene">
          <div className="inner">
            <p className="cote">De 18h00 à 19h30</p>
            <div className="sec-body">
              <h2 className="avant-scene-titre" id="titre-avant-scene">Une grande <span>Avant-Scène</span></h2>
              <p className="lead">La soirée commence à 18h00, et elle commence fort. Pendant une heure et demie, le hall du Centre de Congrès de l'Aube est à vous : des rencontres, des découvertes, un cocktail et un photo booth. Venez dès l'ouverture des portes pour tout vivre.</p>
              <ul className="quatre" data-line-flank="">
                {AVANT_SCENE.map((b) => (
                  <li key={b.titre}>
                    <h3 className="quatre-titre">{b.titre}</h3>
                    <p>{b.texte}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="sec sec--alt" aria-labelledby="titre-speakers">
          <div className="inner">
            <p className="cote">Les speakers</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-speakers">Six voix, encore sous embargo</h2>
              <p className="lead">Les noms se dévoileront un par un. Suivez <a href={INSTAGRAM} target="_blank" rel="noopener">@tedxuttroyes sur Instagram{NOUVELLE_FENETRE}</a> pour les découvrir en premier.</p>
              <ol className="slist slist--duo">
                {EMBARGOS.map((barres, i) => (
                  <li className="sl-row" key={i}>
                    <span className="sl-photo" aria-hidden="true" />
                    <span className="sp-id">Speaker 0{i + 1}</span>
                    <span className="sl-name" aria-hidden="true">{barres.map((l) => <span className="redact" style={{ width: l }} key={l} />)}</span>
                    <span className="visually-hidden">Nom sous embargo</span>
                    <span className="sp-status">annonce : à venir</span>
                  </li>
                ))}
              </ol>
              <p className="more-row"><a className="link-more" href="/speakers/">Voir la page des speakers <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M9 18l6-6-6-6" /> </svg></a></p>
            </div>
          </div>
        </section>

        <section className="sec" id="tarifs" aria-labelledby="titre-tarifs">
          <div className="inner">
            <p className="cote">Les tarifs</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-tarifs">Choisir votre place</h2>
              <div className="tarifs" data-line-flank="">
                {TARIFS.map((g) => (
                  <div className="tarifs-groupe" key={g.groupe}>
                    <h3 className="h-md">{g.vip ? <>Billets <span className="badge-vip">VIP</span></> : g.groupe}</h3>
                    <p>{g.detail}</p>
                    <ul>
                      {g.billets.map((b) => (
                        <li className="tarif" key={b.nom}>
                          <span className="tarif-nom">{b.nom}{b.condition && <span className="tarif-condition">{b.condition}</span>}</span>{' '}
                          <span className="tarif-prix"><strong>{b.prevente ?? b.prix}&nbsp;€</strong>{b.prevente && <> <span className="tarif-condition">en prévente, puis {b.prix}&nbsp;€</span></>}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="notice">Tarifs prévente selon disponibilité sur Billetweb.</p>
            </div>
          </div>
        </section>

        <section className="sec sec--alt" aria-labelledby="titre-preuve">
          <div className="inner">
            <p className="cote">Depuis 2016</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-preuve">Neuf éditions déjà, et des idées qui restent</h2>
              <p className="lead">Après la soirée, les talks sont publiés sur la chaîne YouTube <a href="https://www.youtube.com/@TEDx" target="_blank" rel="noopener">TEDx Talks{NOUVELLE_FENETRE}</a>. Dans la salle, vous les entendez avant tout le monde.</p>
              <ul className="data-lines preuve-chiffres">
                <li><strong>61</strong><span>talks depuis 2016</span></li>
                <li><strong>2&nbsp;500</strong><span>spectateurs en neuf éditions</span></li>
                <li><strong>6</strong><span>nouveaux talks le 18 mars 2027</span></li>
              </ul>
              <figure className="preuve-photos">
                <ul className="arch-strip">
                  {PREUVES.map((p) => <li key={p.nom}><Archive {...p} sizes="(min-width: 1024px) 340px, 33vw" /></li>)}
                </ul>
                <figcaption>Archives des éditions 2023 et 2024</figcaption>
              </figure>
              <p className="more-row"><a className="link-more" href="/editions/">Parcourir les éditions passées <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M9 18l6-6-6-6" /> </svg></a></p>
            </div>
          </div>
        </section>

        <section className="sec" id="infos-pratiques" aria-labelledby="titre-infos">
          <div className="inner">
            <p className="cote">Infos pratiques</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-infos">Venir au Centre de Congrès</h2>
              <ul className="facts">
                <li><strong>Centre de Congrès de l'Aube</strong> <span className="data">2 rue Pierre Labonde, 10000 Troyes</span> <a className="link-more" href={ITINERAIRE} target="_blank" rel="noopener">Voir l'itinéraire{NOUVELLE_FENETRE} <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M7 17L17 7M9 7h8v8" /> </svg></a></li>
                <li><strong>Environ 15 minutes à pied depuis la gare</strong> <span className="data">bus TCAT et parkings publics à proximité</span></li>
                <li><strong>Accessible aux personnes à mobilité réduite</strong> <span className="data">prévenez-nous, nous préparerons votre accueil</span> <a className="link-more" href={`mailto:${CONTACT}`}>{CONTACT}</a></li>
                <li><strong>Tout public</strong> <span className="data">vestiaire sur place</span></li>
              </ul>
              <div className="ticker-cal soiree-agenda"><Agenda /></div>
              <p className="more-row"><a className="link-more" href="/faq/">Lire la FAQ pratique <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M9 18l6-6-6-6" /> </svg></a></p>
            </div>
          </div>
        </section>

        {/* L'appel final, en trois morceaux posés l'un sous l'autre : le bouton
            est l'enfant direct de .soiree pour pouvoir y coller au bas de
            l'écran jusqu'à sa place, sous le titre. */}
        <section className="band band--haut" aria-labelledby="titre-appel">
          <div className="inner">
            <p className="cote">Billetterie</p>
            <div className="sec-body">
              <h2 className="band-title" id="titre-appel">Et si vous veniez questionner vos limites ?</h2>
            </div>
          </div>
        </section>
        <div className="resa-fixe">
          <div className="inner">
            <div className="sec-body">
              <a className="btn btn--primary" href={BILLETTERIE} target="_blank" rel="noopener">Réserver ma place{NOUVELLE_FENETRE}</a>
            </div>
          </div>
        </div>
        <div className="band band--bas">
          <div className="inner">
            <div className="sec-body">
              <span className="resa-prise" data-line="plug" aria-hidden="true" />
              <p className="band-note">Billetterie hébergée sur Billetweb. Aucune donnée n'est collectée sur ce site.</p>
            </div>
          </div>
        </div>
      </div>
    </Cadre>
  );
}
