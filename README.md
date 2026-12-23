# Site TEDxUTTroyes 2027 : "Le relevé"

Site de la dixième édition de TEDxUTTroyes (jeudi 18 mars 2027, la soirée commence à 18h00 avec une grande Avant-Scène, la scène prend le relais à 19h30, premier talk à 19h45, Centre de Congrès de l'Aube, Troyes). Tout le site est une seule application Next.js (App Router, React, TypeScript) depuis le 2026-10-11 : un site vitrine, sans cookie ni base de données. L'espace connecté de l'équipe, des speakers et des prestataires (`/espace/`) a été retiré le 2026-12-23 ; son code reste dans l'historique git. Le site garde sa feuille unique et ses scripts en JavaScript pur, dans `public/assets/`.

## La direction artistique en deux mots

Le site est construit autour d'un concept directeur unique : **la ligne continue**, qui matérialise la limite du thème. Sur l'accueil, un seul trait SVG rouge parcourt toute la page et change de comportement : au seuil, la question du titre se tient à cheval dessus ; juste après, un interlude fixe recouvre l'écran le temps d'un message sur la ligne, puis s'efface ; au moment "franchir", il reste droit et un mot le traverse au défilement ; les moments "s'adapter" et "speakers" le laissent filer droit ; au moment "le lieu", il plie autour du bloc carte + présentation ; puis, après la feuille de salle, il redescend à 2016, tourne à l'horizontale et devient la frise des éditions, forme le 1 du grand 10 en retombant de 2027, se branche dans le bouton Réserver (centré), et file en trait fin souligner la mention de licence TED du footer. Le trait se dessine au fil du défilement (`sources/assets/js/line.js`) : le CSS place les contenus, le script mesure les ancres `data-line` et relie. Les pages intérieures ont elles aussi leur tracé depuis le 2026-08-26 : le même trait, servi par le même script, qui serpente entre le rail de gauche et le milieu de la marge droite et se branche dans le bouton final. **Chaque type de page a sa silhouette**, décidée par les blocs qui portent `data-line-flank` : deux ailes sur une fiche speaker (la fiche, puis les fiches voisines), une seule au centre sur une fiche d'édition (l'équipe), un quinconce sur le registre, un peigne sur le Hall of Fame, une alternance par groupe sur la FAQ, une grille encadrée sur l'index des speakers et sur les partenaires. Le tableau complet est dans CLAUDE.md. Sur ces pages, le trait atteint le bouton d'appel aux deux tiers du défilement : le dernier tiers se lit avec la prise déjà allumée. Deux nuances depuis l'audit du 2026-08-28 : l'accueil en bureau fait exception (son défilement virtuel ne le permet pas, la prise y reste vers 95 %), et sur les quatre pages les plus longues un plafond d'avance retarde la prise jusqu'à 70 à 86 %, pour que la pointe du trait ne sorte jamais par le bas de l'écran et continue d'accompagner la lecture. Mesuré : la pointe reste entre 0,2 et 0,85 hauteur d'écran sur toutes les pages, à toutes les tailles. Marge technique en Space Mono, contenu à sa droite. Sans JavaScript : dorsale verticale statique, comme avant.

À ne pas défaire : les speakers non annoncés sont des **fiches sous embargo** (barres de caviardage), les éditions passées un **registre**, le compte à rebours un **téléscripteur** mono d'une seule ligne.

## Structure

Les pages du site public sont des pages Next.js, précalculées au build. Chaque page se sert en URL sans extension et avec une barre finale (`/editions/`, `/speakers/2019/alexandre-dana/`). Les anciennes adresses en `.html` (ancien site inclus) sont redirigées en 301 par `next.config.ts`. Tous les liens internes sont absolus depuis la racine (`/editions/`, `/assets/...`) et restent de simples `<a>`, jamais des `<Link>` de Next : chaque changement de page recharge la page entière, ce qui relance la ligne et le voile.

```
app/
  (accueil)/             L'accueil, avec son propre layout racine (classe
                         journey, carte, scripts du voile et de l'interlude) :
                         le parcours de la ligne, seuil, franchir, s'adapter,
                         speakers, lieu, programme, frise des éditions, prise
  (pages)/               Les pages intérieures (classe parcours) :
    speakers/            Les 6 fiches sous embargo
    speakers/[annee]/[slug]/  Une fiche par speaker passé (61), depuis
                         contenu/speakers.tsx
    editions/            Le registre des 9 éditions, depuis contenu/editions.tsx
    editions/[edition]/  Une fiche par édition (9), speakers cliquables
    hall-of-fame/        Toutes les voix passées, depuis contenu/speakers.tsx
    devenir-speaker/, programme/, partenaires/, a-propos/, faq/,
    mentions-legales/
    tedx-utt-10e/        La page cachée du jeu de piste : hors menu, hors
                         plan du site, en noindex. Ne pas la lier.
  global-not-found.tsx   La 404 de tout le site, rendue côté serveur
  _site/                 Ce que les pages partagent : Document (head, polices,
                         feuille, scripts), Cadre (en-tête, menu, filigrane,
                         pied de page), Tete (titre, meta, partage), Bandeau
                         (bas de page et prise de la ligne), liens.ts
                         (billetterie, réseaux,
                         noms des scripts), ScriptsDuSite
contenu/
  speakers.tsx           Les fiches des speakers passés
  editions.tsx           Le registre des éditions (équipes, galeries, faits)
sources/
  assets/                Les sources commentées de la feuille et des scripts,
                         jamais servies : c'est ici qu'on les retouche
    css/main.css         Feuille unique (sommaire commenté en tête de fichier)
    js/reveal.js         Le dévoilement du 10 novembre 2026 : plus chargé
                         depuis le 2026-11-11, gardé pour les pages en cache
    js/main.js           Script commun (menu, header, téléscripteur, interlude
                         de l'accueil, filigrane, invitation Instagram)
    js/line.js           La ligne continue, sur tout le site. Deux régimes :
                         l'accueil (body.journey, défilement virtuel en
                         bureau) et les pages intérieures (body.parcours,
                         serpentin entre deux rails en mobile). Sans JS :
                         dorsale CSS.
    js/map.js            Carte Mapbox du lieu, chargée à l'approche du bloc ;
                         le plan SVG reste la version par défaut
public/
  robots.txt, sitemap.xml
  assets/
    css/main-v21.css     Les mêmes, sans leurs commentaires, tirés des sources
    js/main-v15.js       par scripts/epurer-assets.mjs : ne jamais les
    js/line-v11.js       retoucher à la main
    js/map-v3.js
    js/reveal-v4.js
    agenda/              La soirée en .ics (revelation.ics, plus lié, reste
                         servi pour les liens déjà distribués)
    fonts/               Bricolage Grotesque, Space Mono 400 et 700, DM Sans,
                         hébergées sur le site
    img/, video/         Logo, marque de la dixième édition, favicons, image de
                         partage, visuels des éditions, vidéos du voile et de
                         l'interlude
```

**React et les scripts du site.** Les pages n'ont aucun composant client dans leur contenu : React les hydrate une fois, puis n'y touche plus. Les quatre scripts, eux, modifient la page (textes dévoilés, tracé de la ligne, contenu déplacé dans le wrapper du défilement virtuel) : `ScriptsDuSite` ne les injecte qu'après l'hydratation, sans quoi React verrait l'écart et referait la page, effaçant leur travail. Même raison pour les deux `<template>` du dévoilement de l'accueil, écrits en HTML brut : le navigateur range le contenu d'un `<template>` à part, React ne l'y retrouverait pas.

**Ajouter un speaker passé ou une édition** : une entrée dans `contenu/speakers.tsx` ou `contenu/editions.tsx`. La fiche, le registre, le Hall of Fame et les cartes des fiches édition suivent d'eux-mêmes.

## Le jeu de piste (page cachée)

Une page du site n'est dans aucun menu, dans aucun pied de page, ni dans `sitemap.xml`, et porte `<meta name="robots" content="noindex, nofollow">` : `tedx-utt-10e/`. Elle affiche un mot de passe, « Genius mieux que la Junior », et deux boutons : un `mailto:` vers `geniusutt@utt.fr` et le compte Instagram `@tedxuttroyes`. Ce n'était pas un code de réduction : la personne qui trouvait la page nous envoyait le mot de passe, l'équipe vérifiait et lui réservait sa place (tarif normal VIP), une seule, à la première personne qui écrivait.

Modifié le 2026-09-20 : **la place a été gagnée**, et la page le dit. Un encadré `.notice` ouvre la section du mot de passe (« La place a déjà été gagnée... il n'y a plus de place à réclamer ici »), le chapô ne promet plus de place, le texte est passé au passé et le mot de passe reste affiché « pour mémoire ». Le bouton principal ne dit plus « Nous envoyer le mot de passe par e-mail », qui aurait contredit l'encadré : il est devenu « Nous écrire par e-mail », sans corps pré-rempli, et garde son `data-line="plug"`. Le reste de la page ne bouge pas : l'avant-première de la date et du thème reste sa récompense, et la charade de la FAQ reste à résoudre.

La page annonce en outre, en avant-première, la date et le thème de l'édition : « Franchir ou s'adapter ? » et « Jeudi 18 mars 2027 », en clair et sans masquage, alors que le reste du site les a remplacés par des étoiles jusqu'au 10 novembre 2026 à 16h00. Depuis la révélation, son texte dit que tout le site les donne. C'est la récompense de la charade, et la seule exception au masquage : elle ne tient que parce que la page est introuvable (hors menu, hors sitemap, `noindex`, sans Open Graph) et parce que son `<title>` reste neutre. Un encadré demande au visiteur de garder la primeur pour lui.

Modifié le 2026-08-28 : l'adresse est passée de `tedx-utt-10ans/` à `tedx-utt-10e/`. Il s'agit de la dixième édition, pas d'un anniversaire de dix ans, et la charade de la FAQ a suivi (le troisième morceau est désormais le rang de l'édition, `10e`). L'ancienne adresse n'est pas redirigée : elle renvoie une 404. Les fichiers de la marque ont été renommés dans le même mouvement (`logo-10ans*.svg` devient `logo-10e*.svg`, idem pour les trois icônes).

Modifié le 2026-08-18 : la première version distribuait un code de réduction de 100 % (`codesite10`) à saisir sur la billetterie. Ce code n'a plus cours depuis le passage de la billetterie sur Billetweb, le 2026-08-27 ; il n'était de toute façon plus affiché nulle part.

On y arrive sans ouvrir le code source ni la console : la charade est posée en clair dans la FAQ (groupe « Le jeu de piste »), et la page 404 souffle qu'une telle page existe. Les trois morceaux de l'adresse : `tedx` (le programme sous licence duquel la soirée existe), `utt` (l'école), `10e` (le rang de cette édition, en chiffres suivis de la lettre « e »), reliés par des traits d'union.

À tenir :

- **Ne pas lier la page**, ne pas l'ajouter au menu, au pied de page ni au `sitemap.xml`, ne rien écrire dans `robots.txt` (un `Disallow` publierait l'adresse à qui lit ce fichier).
- **Pas de balises Open Graph** sur cette page : un lien partagé sur un réseau ne doit pas afficher d'aperçu qui vend la mèche.
- Si l'adresse change, la charade de la FAQ change avec elle.
- La page ne définit aucune règle CSS : elle se compose uniquement de classes existantes (`sec`, `cote`, `prose`, `notice`, `ticker-label`, `ticker-value`, `actions`, `btn`). Pas de renommage de la feuille à prévoir de son fait.
- Le mot de passe est le seul endroit du site qui force `white-space: normal` en style en ligne sur un `.ticker-value` : la classe est en `nowrap` pour le téléscripteur, et la phrase déborderait sous 400 px sans cela.

## Tester en local

```
npm install
npm run dev
```

Pour juger le rendu réel (scripts injectés après l'hydratation), préférer `npx next build` puis `npx next start`. Le petit serveur Python d'autrefois ne sert plus : il n'y a plus de pages HTML dans `public/`.

Tests : `npm test` (unitaires : les fichiers servis sont à jour de leurs sources) et `npm run test:public` (non-régression du site public, à lancer contre un déploiement avec `E2E_URL` : en local, la mesure d'audience de Vercel manque et fait échouer chaque page).

## Déploiement

Le site est hébergé sur Vercel (équipe `ted-x-uttroyes`, projet `tedxuttroyes`, région des fonctions `fra1`). Une fusion dans `main` part en production ; chaque branche a sa prévisualisation, protégée par l'authentification Vercel. Le domaine principal est `tedxuttroyes.fr`, `www` redirige vers lui.

Le build (`npm run build`) construit Next.js. Les redirections 301, les en-têtes de sécurité et la politique de cache vivent dans `next.config.ts` ; `vercel.json` ne porte que la région.

**Feuille et scripts sans commentaires** (depuis le 2026-11-23) : les visiteurs ne lisent plus la documentation du projet. Les sources commentées vivent dans `sources/assets/`, jamais servies ; `node scripts/epurer-assets.mjs` en tire les fichiers servis dans `public/assets/`, identiques au code près, commentaires en moins (rien n'est minifié). Un test unitaire (`tests/unit/assets.test.ts`) échoue si un fichier servi n'est plus à jour de sa source ; `node scripts/epurer-assets.mjs --verifier` fait le même contrôle.

**Cache** : la feuille et les scripts sont mis en cache un mois, les images et les polices un an. Après une mise en ligne, une retouche de la feuille ou d'un script exige de le renommer : retoucher la source dans `sources/assets/`, passer au numéro suivant dans `app/_site/liens.ts` (`FEUILLE` pour la feuille, `SCRIPTS` pour les scripts, seul endroit où leurs noms sont écrits), puis lancer `node scripts/epurer-assets.mjs`, qui écrit le nouveau fichier et retire l'ancien. `reveal-v4.js`, qui n'est plus chargé, garde son nom.

**Ne jamais publier** : `README.md`, `CLAUDE.md`, `migration/` et les fichiers de travail restent hors de `public/`. Tout ce qui est dans `public/` est en ligne.

**Comparatif avant une mise en production qui touche au site public** : deux outils.

- `node scripts/comparer-public.mjs <url-avant> <url-apres>` compare ce que le navigateur voit, page par page : tête (titre, meta, données structurées), structure et texte, et la boîte de chaque élément à 375, 1280 et 1920 px. Les écarts sont écrits dans `.comparaison-public/`. C'est lui qui juge le contenu.
- `node scripts/instantane-public.mjs capture <url> public avant.json`, puis la même chose sur la prévisualisation, puis `compare avant.json apres.json` (avec `IGNORER=x-robots-tag` pour une prévisualisation) : statuts, redirections, en-têtes, cookies et empreinte des fichiers statiques. Il ne compare plus l'empreinte des pages, que Next change à chaque construction.

## Placeholders à compléter avant mise en ligne

**Ce tableau est la seule liste des points à compléter.** Rien de ce qui est servi ne porte de commentaire, ni le HTML, ni la feuille, ni les scripts ; les commentaires vivent dans le code (pages, composants, et les sources de `sources/assets/`), dont un `PLACEHOLDER` dans `sources/assets/js/map.js`.

| Quoi | Où | Comment |
|---|---|---|
| Biographies courtes | 14 fiches speakers 2016 et 2017 | elles ont bien une bio depuis le 2026-08-18, mais courte (180 à 300 caractères) et ouverte sur une phrase de raccord fabriquée (« Sur la scène de TEDxUTTroyes 2016, autour du thème *Shape the future*, X a défendu l'idée « ... » »). Elles n'ont pas non plus de ligne `Domaine :`, contrairement aux quarante-sept autres. À reprendre au fil de l'eau, sur le modèle des fiches 2021 et 2023 : un `<p class="ed-meta">Domaine : ...</p>` en minuscule, puis deux ou trois paragraphes, dans `contenu/speakers.tsx` (champs `domaine` et `bio`). |
| Playlists YouTube par édition | `app/(pages)/editions/[edition]/page.tsx` | aucune playlist n'existe côté chaîne : les liens pointent vers une recherche YouTube « TEDxUTTroyes + année ». À remplacer le jour où des playlists sont créées. |
| Jeton Mapbox | `sources/assets/js/map.js` | le jeton public et le style rouge viennent du compte personnel `solene-drnx` (ancien site). Laissé tel quel à la demande de Baptiste le 2026-08-18 ; à basculer un jour sur un compte Mapbox de l'association, restreint au domaine tedxuttroyes.fr. |
| Déroulé du jour J | `contenu/soiree.ts` (lu par l'accueil et le programme) | horaires indicatifs (portes 18h00, ouverture 19h30, premier talk 19h45, fin des talks vers 22h30) à figer quand le programme sera arrêté. À reporter dans la FAQ, `app/_site/Agenda.tsx` et le fichier `.ics`. |
| Tarifs | `contenu/soiree.ts` (`TARIFS`) | à la fin de la prévente d'un billet sur Billetweb, retirer sa valeur `prevente`. |
| Photos de la soirée | `app/(pages)/programme/page.tsx` | aucune archive de L'Avant-Scène, du cocktail d'accueil, du photo booth ni du pot VIP ; rien non plus de 2025 et 2026. |
| Image de partage (Open Graph) | `public/assets/img/og/og-2027-revele.jpg` | carte 1200x630 autour du X moiré de la dixième édition, avec le thème et la vraie date, en service depuis le 2026-11-11 (`PARTAGE_2027` dans `app/_site/Tete.tsx`). `og-2027-v2.jpg`, la version à date masquée, reste sur le serveur pour les partages déjà publiés. |

Réglé le 2026-08-28 : les onze biographies manquantes (les sept fiches 2021, et Karim Hechmi, Léo Techmaker, Marcel Soh et Serge Rohmer pour 2023) ont été fournies par Baptiste et posées avec leur ligne `Domaine :`. Plus aucune fiche ne porte le texte de remplacement « Les archives du site n'ont pas conservé de biographie ».

Réglé le 2026-08-27 : la billetterie a quitté HelloAsso pour Billetweb, `https://www.billetweb.fr/tedxuttroyes-2027-10e-edition` (aujourd'hui écrite une seule fois, dans `app/_site/liens.ts`, que reprennent toutes les pages, le JSON-LD `offers` de l'accueil et la 301 de `billetterie.html` dans `next.config.ts` ; restent à part le fichier `assets/agenda/tedxuttroyes-2027.ics` et l'URL Google Agenda du seuil de l'accueil). La newsletter n'existe plus : la mention a été retirée des mentions légales et le renvoi de `speakers/index.html` pointe désormais vers Instagram.

Réglés le 2026-08-18 : mentions légales, sites des partenaires, chiffres de l'accueil, tarifs et conditions d'échange de la FAQ, date et rôles de l'édition 2026, liens LinkedIn de l'équipe 2026, biographies des speakers 2016 et 2017, mot de passe de la page cachée (la place se réclame par e-mail ou sur Instagram, plus par code sur la billetterie).

## Gabarits

**Créer une page** : un dossier sous `app/(pages)/` avec son `page.tsx`, sur le modèle d'une page voisine du même type : `<Cadre>` autour du contenu (en-tête, menu, filigrane, pied de page avec la mention de licence), `<Tete>` pour le titre et le partage, `<Bandeau>` en bas de page (son bouton porte le `data-line="plug"` de la ligne), et les mêmes ancres `data-line-flank` que ses semblables (le tableau des recettes est dans CLAUDE.md). Puis l'ajouter à `public/sitemap.xml`. Aucun composant client dans le contenu, aucun `<Link>`.

**Annoncer un speaker** (`app/(pages)/speakers/page.tsx` et le bloc speakers de `app/(accueil)/page.tsx`) : remplacer une fiche sous embargo par cette carte, et créer le dossier `public/assets/img/speakers/` au premier ajout.

```tsx
<li className="sp-card sp-card--live">
  <div className="sp-photo">
    <img src="/assets/img/speakers/prenom-nom.jpg" alt="Portrait de Prénom Nom" width="600" height="750" loading="lazy" />
  </div>
  <span className="sp-id">Intervenant·e 01</span>
  <p className="sp-name">Prénom Nom</p>
  <p className="sp-bio">Mini bio en une ou deux phrases : qui parle, depuis quelle expérience.</p>
  <p className="sp-talk"><span className="sp-talk-k">Talk</span> Le titre du talk</p>
  <span className="sp-status sp-status--live">annoncé·e</span>
</li>
```

**Ajouter un partenaire** (`contenu/partenaires.ts`) : un logo se déclare une fois (`L(nom, fichier, largeur, hauteur, lien)`), puis se place dans la liste de son édition ; une édition nouvelle est une entrée de plus en tête de `PARTENAIRES`, la page en fait une section. Le fichier va dans `public/assets/img/partenaires/logos/`, en WebP, **recadré sur son contenu** (sans marge transparente ni blanche autour, sinon il paraîtra plus petit que ses voisins) ; un logo sombre sur fond transparent reçoit une plaque blanche, sinon il disparaît sur le noir. `largeur` et `hauteur` sont celles du fichier : la page en tire une surface égale pour tous les logos, plafonnée à 64 px de haut pour rester sous le logo de TEDxUTTroyes (règle TEDx, ne pas retirer ce plafond). Un partenaire sans site connu n'a pas de lien.

## À vérifier (préremplis, non garantis)

- **Thèmes des éditions passées** : extraits de l'ancien site, dont « Shape the futur » (2016), orthographe à confirmer.
- **Adresse et accès du lieu** : « 2 rue Pierre Labonde, 10000 Troyes », « un quart d'heure à pied de la gare », « au bord du canal » : à valider sur place.
- **Textes About TED / About TEDx** : adaptation française d'usage, à faire relire.
- **Heure de fin** : le JSON-LD de l'accueil (`app/(accueil)/page.tsx`) indique 23h00, à ajuster avec le déroulé définitif.
- **L'Avant-Scène** (rencontres associatives et professionnelles, de 18h00 à 19h30 dans le hall : associations de l'UTT, entreprises, cocktail d'accueil, photo booth) : annoncée sur l'accueil, la FAQ et le programme, qui lui consacre une section (`#avant-scene`). Le 2026-11-02, elle a remplacé le « mini forum de recrutement », expression à ne plus employer.
- **Édition 2026** : vendredi 20 mars 2026 au Centre de Congrès de l'Aube, cinq talks donnés, quatre publiés sur la chaîne TEDx Talks (celui de Franck Robin n'a pas été capté). La sixième voix annoncée, Jean-Marie Simon, n'a pas pu être présente. Confirmé par Baptiste le 2026-08-18.
- **2018 et 2020** figurent comme années sans édition (c'est ce qui fait de 2027 la dixième) : la frise de l'accueil ne les affiche pas (retirées le 2026-07-18 à la demande de Baptiste), le registre des éditions les mentionne dans le texte.

## Règles TEDx intégrées (ne pas défaire)

- Aucun logo ni nom de partenaire sur la page d'accueil : les partenaires vivent uniquement sur leur page dédiée.
- Le texte officiel « Qu'est-ce que TEDx ? » et le lien vers ted.com/tedx sont sur l'accueil.
- Le footer de chaque page porte la mention : « Cet événement TEDx indépendant est organisé sous licence de TED. »
- La dénomination complète « TEDxUTTroyes » est utilisée partout, jamais « TEDx » ou « TED » seuls pour désigner l'événement, et le nom n'est jamais composé en capitales forcées.
- Les logos partenaires sont plafonnés en CSS pour rester plus petits que le logo de l'événement.

## Notes techniques

- **Polices** : 8 fichiers woff2 locaux. Bricolage Grotesque en variable (graisses 200 à 800), Space Mono 400 et 700 (données, marges, téléscripteur : la chasse fixe supprime tout tressautement de chiffres), DM Sans en variable (corps de texte). Aucun appel à un service tiers.
- **Téléscripteur** : cible figée à l'instant UTC `2027-03-18T17:00:00Z` (18h00 heure de Paris, encore en heure d'hiver à cette date : l'ouverture des portes). Sans JavaScript, le bloc est masqué et la date en clair reste affichée.
- **Motion** : une seule séquence d'entrée (la ligne se trace, le hero entre, le téléscripteur s'allume) et un seul moment au scroll (le dixième bâton se trace). Pas de reveals dispersés. `prefers-reduced-motion` neutralise tout.
- **Photos** : les photos (registre, fiches, galeries, bande d'archives) sont affichées en couleur, cadrées par les mêmes filets. Le fond du hero reste assombri (`brightness`) pour la lisibilité du titre. Les grandes images de l'accueil (diptyque, feuille de salle, photo du lieu) sont servies en WebP à plusieurs largeurs via `srcset` et `sizes` : un téléphone télécharge la variante à sa taille, pas l'original. Les variantes sont produites avec Pillow, comme les visuels d'éditions.
- **Mobile** : mise en page mobile first, vérifiée de 320 à 768 px de large plus le cas paysage. Aucun débordement horizontal, aucun texte sous 12 px (à l'exception des étiquettes du plan de situation SVG, calibrées au caractère près dans leur `viewBox`), cibles tactiles à 44 px pour toutes les commandes (les liens posés au milieu d'une phrase relèvent de l'exception WCAG 2.5.8). Trois adaptations de fond : la feuille de salle de l'accueil reste pleinement opaque (l'allumage progressif au passage du trait n'a de sens qu'avec le défilement virtuel du desktop), l'album des éditions devient un carrousel à `scroll-snap` qui garde année et thème, et les portraits d'édition passent en deux colonnes. La ligne continue de l'accueil, elle, traverse aussi la page sur téléphone (2026-08-26) : en mobile elle serpente d'une marge à l'autre en traversant la page, sans jamais figer le défilement. En bureau (2026-08-27), ces pages sont revenues à la dorsale verticale statique en pur CSS : le trait animé y est réservé au téléphone et à la tablette. Cette dorsale s'arrête sur le bouton d'appel de la page et le rejoint par un raccord horizontal (2026-08-28). Les blocs concernés portent `data-line-flank` (la liste des speakers, la fiche du lieu, la section de la dixième édition) ; la feuille de salle et les deux moments qui portent un mot gardent la marge de gauche. Les deux mots qui franchissent jouent eux aussi sur téléphone : « Au-delà » entre par la gauche et franchit le trait, « Jusqu'ici » arrive de la droite et s'arrête contre lui. Leur minutage est propre au mobile : la course va du bas de l'écran au tiers supérieur. La pointe du trait vivant au centre de l'écran, il n'y a de ligne à franchir qu'au-dessus du centre, et c'est là que le mot doit achever sa traversée.
- **Accessibilité** : navigation clavier complète (menu mobile inclus, fermeture par Échap), contrastes AA sur fond sombre (corps 9:1, secondaire 4,9:1), barres de caviardage doublées d'un texte pour lecteurs d'écran, téléscripteur doublé d'une phrase statique.
- **La marque de la dixième édition** : le X moiré exporté par Baptiste vit dans `assets/img/` en cinq versions (`logo-10e.svg` la marque seule, `logo-10e-texte.svg` le bloc complet, `logo-10e-anime.svg` et `logo-10e-texte-anime.svg` les boucles de 5,9 s, `logo-10e-intro.svg` la même animation jouée une seule fois en 2,36 s puis figée, remplacée au voile d'ouverture par `assets/video/logo-10e-intro-1120.mp4` le 2026-08-30). Elle sert de favicon (`favicon-10e.svg`, `favicon-10e.png`, `webclip-10e.png` : traits épaissis, sans quoi le moiré se referme sous 32 px), de voile d'ouverture de l'accueil, de signature du moment « Dixième édition », de filigrane de la 404, de sujet de la page cachée et de motif de l'image de partage. Tout le CSS correspondant est en section 22 de la feuille.
- **Voile d'ouverture** : l'accueil s'ouvre sur l'animation du X, une seule fois par onglet. Un script en ligne dans le `<head>` pose la classe `voile-on` ; sa sortie est une animation CSS de 2,9 s en `forwards`, le voile ne capte pas le pointeur et la page est utilisable dessous dès la première image. Rien ne peut le laisser coincé, même si un script tombe. Neutralisé en `prefers-reduced-motion` et sans JavaScript. Deux paliers depuis le 2026-08-26 : la première venue voit le dessin se tracer (2,9 s), une visite suivante reçoit la version courte, 1 s sur le logo déjà fini (classe `voile-court`). Le site écrit deux clés dans le navigateur, et deux seulement : `tedx-ouverture` (mémoire de session) et `tedx-ouverture-vue` (mémoire locale, l'animation complète a déjà été vue). Les deux sont documentées dans les mentions légales pour que la promesse « aucun cookie » reste exacte.
- **Typographie** : les tirets cadratins et demi-cadratins sont proscrits sur l'ensemble du site (règle éditoriale du projet).
