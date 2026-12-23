import { Bandeau } from '../_site/Bandeau';
import { FondMarque } from '../_site/Cadre';
import { EnTete } from '../_site/EnTete';
import { Invitation } from '../_site/Invitation';
import { BILLETTERIE, INSTAGRAM, LINKEDIN, SITE } from '../_site/liens';
import { PiedDePage } from '../_site/PiedDePage';
import { JsonLd, PARTAGE_2027, Tete } from '../_site/Tete';

// L'accueil. Un seul trait rouge le parcourt de haut en bas : line-v11.js lit
// les ancres data-line (cross, avoid, turn, drop, plug, finale) et les deux
// sondes, puis dessine le trait au fil du défilement. Déplacer ou retirer un
// bloc qui porte data-line change le tracé : vérifier le rendu au défilement
// après toute retouche.
//
// Hors de .jscroll, et avant lui, les couches fixes : voile d'ouverture,
// interlude, filigrane (et, après lui, l'invitation Instagram). Posées dedans, elles se caleraient sur le wrapper
// translaté du défilement virtuel.

// N'est posé que si le voile joue sa version longue : sans cela, la vidéo
// serait téléchargée à chaque page pour un voile que personne ne verra.
const SOURCE_DU_VOILE =
  'try { var vm = document.querySelector(".voile-mark--trace"), vh = document.documentElement; if (vm && vh.classList.contains("voile-on") && !vh.classList.contains("voile-court")) { vm.src = vm.getAttribute("data-src") } } catch (e) { }';

export default function Accueil() {
  return (
    <>
      <Tete
        titre={"TEDxUTTroyes 2027 : Franchir ou s'adapter ?"}
        description={"La dixième édition de TEDxUTTroyes explore la limite : franchir ou s'adapter ? Jeudi 18 mars 2027, 18h00, Centre de Congrès de l'Aube, Troyes."}
        chemin="/"
        partage={{
          ...PARTAGE_2027,
          description: "La dixième édition de TEDxUTTroyes explore la limite. Jeudi 18 mars 2027, 18h00, Centre de Congrès de l'Aube, Troyes.",
        }}
      />
      <JsonLd
        donnees={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: "TEDxUTTroyes 2027 : Franchir ou s'adapter ?",
          description: "Dixième édition de TEDxUTTroyes autour du thème de la limite : franchir ou s'adapter ? Talks en direct et vidéos de conférences TED au Centre de Congrès de l'Aube, à Troyes.",
          startDate: '2027-03-18T18:00:00+01:00',
          doorTime: '2027-03-18T18:00:00+01:00',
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
          offers: { '@type': 'Offer', url: BILLETTERIE, priceCurrency: 'EUR', availability: 'https://schema.org/PreOrder' },
          maximumAttendeeCapacity: 750,
        }}
      />

      <a className="skip-link" href="#contenu">Aller au contenu</a>

      <div className="voile" aria-hidden="true">
        <video className="voile-mark voile-mark--trace" data-src="/assets/video/logo-10e-intro-1120.mp4" autoPlay muted playsInline preload="auto" width="1120" height="1120" />
        <img className="voile-mark voile-mark--fixe" src="/assets/img/logo-10e.svg" alt="" width="2160" height="2160" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: SOURCE_DU_VOILE }} />

      <div className="interlude" aria-hidden="true">
        <div className="interlude-scene">
          <div className="interlude-col interlude-col--logo">
            <video className="interlude-mark" data-src="/assets/video/logo-10e-texte-scrub-576.mp4" data-src-petit="/assets/video/logo-10e-texte-scrub-384.mp4" muted playsInline preload="none" width="576" height="576" />
          </div>
          <div className="interlude-col interlude-col--texte">
            <h2 className="interlude-titre">Suivez cette ligne,<br /> elle vous guidera<br /> tout au long de votre visite</h2>
          </div>
        </div>
      </div>

      <EnTete actif={{ rubrique: '/', courant: 'page' }} />
      <FondMarque />

      <div className="jscroll">
        <main id="contenu">
        <span className="probe" id="probe-a" aria-hidden="true" />

        <span className="probe" id="probe-b" aria-hidden="true" />

        <section className="hero" aria-label="TEDxUTTroyes 2027, dixième édition">
          <div className="hero-bg" aria-hidden="true"> <img src="/assets/img/editions/2024/galerie/05.webp" alt="" width="1400" height="933" fetchPriority="high" /> </div>
          <div className="mwrap">
            <p className="cote a a1">Dixième édition</p>
            <h1 className="hero-title"> <span className="hero-word a a2">Franchir</span> <span className="hero-sub a a3">ou s'adapter&nbsp;?</span> </h1>
            <p className="hero-fig a a4"> <span className="fig-id">La limite </span>: Se franchit ou s'apprivoise mais ne s'ignore jamais. </p>
            <p className="hero-meta a a5"> <time dateTime="2027-03-18T18:00:00+01:00">Jeudi 18 mars 2027</time> <span className="sep" aria-hidden="true">·</span> <span>18h00</span> <span className="sep" aria-hidden="true">·</span> <span>Centre de Congrès de l'Aube, Troyes</span> </p>
            <div className="actions a a6"> <a className="btn btn--primary" href="https://www.billetweb.fr/tedxuttroyes-2027-10e-edition" target="_blank" rel="noopener">Réserver ma place</a> <a className="btn btn--ghost" href="/programme/">Voir le programme</a> </div>
            <p className="visually-hidden">Le compte à rebours est lancé : l'événement commence le jeudi 18 mars 2027 à 18h00.</p>
            <div className="ticker a a7" aria-hidden="true"> <span className="ticker-label">Temps restant</span> <span className="ticker-value" id="ticker-value">J-000 · 00:00:00</span> </div>
            <div className="ticker-cal a a7">
              {/* Les logos des trois agendas (tracés de Simple Icons, CC0), en
                  aplat comme celui d'Instagram : des marques de tiers, pas des
                  dessins du site. Le nom de chacun est dans aria-label. */}
              <p className="cal-titre" id="cal-titre">Ajouter à mon agenda</p>
              <ul className="cal-list" aria-labelledby="cal-titre">
                <li>
                  <a className="cal-lien" href={"https://calendar.google.com/calendar/render?action=TEMPLATE&text=TEDxUTTroyes%202027%20%3A%20Franchir%20ou%20s%27adapter%20%3F&dates=20270318T170000Z%2F20270318T230000Z&details=Dixi%C3%A8me%20%C3%A9dition%20de%20TEDxUTTroyes%2C%20autour%20du%20th%C3%A8me%20de%20la%20limite%20%3A%20franchir%20ou%20s%27adapter%20%3F%0A%0A18h00%20%3A%20L%27Avant-Sc%C3%A8ne%2C%20rencontres%20associatives%20et%20professionnelles%0A19h30%20%3A%20ouverture%20de%20la%20soir%C3%A9e%2C%20six%20talks%20en%20deux%20sessions%20et%20un%20entracte%0A22h30%20%3A%20pot%20VIP%2C%20rencontre%20avec%20les%20intervenantes%20et%20intervenants%20jusqu%27%C3%A0%20minuit%0A%0A750%20places%20au%20Centre%20de%20Congr%C3%A8s%20de%20l%27Aube%2C%20%C3%A0%20Troyes.%0AProgramme%20%3A%20https%3A%2F%2Ftedxuttroyes.fr%2Fprogramme%2F%0ABilletterie%20%3A%20https%3A%2F%2Fwww.billetweb.fr%2Ftedxuttroyes-2027-10e-edition&location=Centre%20de%20Congr%C3%A8s%20de%20l%27Aube%2C%202%20rue%20Pierre%20Labonde%2C%2010000%20Troyes"} target="_blank" rel="noopener" aria-label="Google Agenda (nouvelle fenêtre)" title="Google Agenda">
                    <svg className="cal-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z" /></svg>
                  </a>
                </li>
                <li>
                  <a className="cal-lien" href="/assets/agenda/tedxuttroyes-2027.ics" aria-label="Apple Calendrier" title="Apple Calendrier">
                    <svg className="cal-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" /></svg>
                  </a>
                </li>
                <li>
                  <a className="cal-lien" href="/assets/agenda/tedxuttroyes-2027.ics" aria-label="Samsung Calendrier" title="Samsung Calendrier">
                    <svg className="cal-logo cal-logo--mot" viewBox="0 10.1 24 3.8" aria-hidden="true" focusable="false"><path d="M19.8166 10.2808l.0459 2.6934h-.023l-.7793-2.6934h-1.2837v3.3925h.8481l-.0458-2.785h.023l.8366 2.785h1.2264v-3.3925zm-16.149 0l-.6418 3.427h.9284l.4699-3.1175h.0229l.4585 3.1174h.9169l-.6304-3.4269zm5.1805 0l-.424 2.6132h-.023l-.424-2.6132H6.5788l-.0688 3.427h.8596l.023-3.0832h.0114l.573 3.0831h.8711l.5731-3.083h.023l.0228 3.083h.8596l-.0802-3.4269zm-7.2664 2.4527c.0343.0802.0229.1949.0114.2522-.0229.1146-.1031.2292-.3324.2292-.2177 0-.3438-.126-.3438-.3095v-.3323H0v.2636c0 .7679.6074.9971 1.2493.9971.6189 0 1.1346-.2178 1.2149-.7794.0458-.298.0114-.4928 0-.5616-.1605-.722-1.467-.9283-1.5588-1.3295-.0114-.0688-.0114-.1375 0-.1834.023-.1146.1032-.2292.3095-.2292.2063 0 .321.126.321.3095v.2063h.8595v-.2407c0-.745-.6762-.8596-1.1576-.8596-.6074 0-1.1117.2063-1.2034.7564-.023.149-.0344.2866.0114.4585.1376.7106 1.364.9169 1.5358 1.3524m11.152 0c.0343.0803.0228.1834.0114.2522-.023.1146-.1032.2292-.3324.2292-.2178 0-.3438-.126-.3438-.3095v-.3323h-.917v.2636c0 .7564.596.9857 1.2379.9857.6189 0 1.1232-.2063 1.2034-.7794.0459-.298.0115-.4814 0-.5616-.1375-.7106-1.4327-.9284-1.5243-1.318-.0115-.0688-.0115-.1376 0-.1835.0229-.1146.1031-.2292.3094-.2292.1948 0 .321.126.321.3095v.2063h.848v-.2407c0-.745-.6647-.8596-1.146-.8596-.6075 0-1.1004.1948-1.192.7564-.023.149-.023.2866.0114.4585.1376.7106 1.341.9054 1.513 1.3524m2.8882.4585c.2407 0 .3094-.1605.3323-.2522.0115-.0343.0115-.0917.0115-.126v-2.533h.871v2.4642c0 .0688 0 .1948-.0114.2292-.0573.6419-.5616.8482-1.192.8482-.6303 0-1.1346-.2063-1.192-.8482 0-.0344-.0114-.1604-.0114-.2292v-2.4642h.871v2.533c0 .0458 0 .0916.0115.126 0 .0917.0688.2522.3095.2522m7.1518-.0344c.2522 0 .3324-.1605.3553-.2522.0115-.0343.0115-.0917.0115-.126v-.4929h-.3553v-.5043H24v.917c0 .0687 0 .1145-.0115.2292-.0573.6303-.596.8481-1.2034.8481-.6075 0-1.1461-.2178-1.2034-.8481-.0115-.1147-.0115-.1605-.0115-.2293v-1.444c0-.0574.0115-.172.0115-.2293.0802-.6419.596-.8482 1.2034-.8482s1.1347.2063 1.2034.8482c.0115.1031.0115.2292.0115.2292v.1146h-.8596v-.1948s0-.0803-.0115-.1261c-.0114-.0802-.0802-.2521-.3438-.2521-.2521 0-.321.1604-.3438.2521-.0115.0458-.0115.1032-.0115.1605v1.5702c0 .0458 0 .0916.0115.126 0 .0917.0917.2522.3323.2522" /></svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="interlude-espace" aria-hidden="true" />

        <section className="mom" id="moment-2" data-line="cross">
          <div className="mwrap">
            <p className="cote">Franchir</p>
            <div className="cross-track" aria-hidden="true"> <span className="cross-word">Au-delà</span> </div>
            <div className="mom-duo">
              <div className="colL">
                <h2 className="mom-title">Décider que la ligne était provisoire</h2> <p className="lead">Le record tombe, le prototype décolle, une voix s'élève là où personne ne parlait. Franchir, c'est regarder la limite en face et passer outre : le mur devient une marche, la frontière un point de départ. C'est le premier versant du thème 2027 : l'audace d'aller de l'autre côté, et ce que ce geste coûte à celles et ceux qui le font.</p>
              </div>
              <figure className="mom-photo"> <img src="/assets/img/2-1600.webp" srcSet="/assets/img/2-800.webp 800w, /assets/img/2-1600.webp 1600w" sizes="(min-width: 1024px) 720px, calc(94vw - 40px)" alt="Le public de TEDxUTTroyes dans l'auditorium du Centre de Congrès de l'Aube" width="1600" height="1066" loading="lazy" /> </figure>
            </div>
          </div>
        </section>

        <section className="mom mom--droite" id="moment-3" data-line="cross" data-cross-dir="rtl">
          <div className="mwrap">
            <p className="cote">S'adapter</p>
            <div className="cross-track cross-track--rtl" aria-hidden="true"> <span className="cross-word">Jusqu'ici</span> </div>
            <div className="mom-duo mom-duo--rtl">
              <figure className="mom-photo"> <img src="/assets/img/1-1600.webp" srcSet="/assets/img/1-800.webp 800w, /assets/img/1-1600.webp 1600w" sizes="(min-width: 1024px) 720px, calc(94vw - 40px)" alt="Jamy Gourmaud sur la scène de TEDxUTTroyes, devant les lettres rouges" width="1600" height="900" loading="lazy" /> </figure>
              <div className="colR">
                <h2 className="mom-title">Ce qui ne se franchit pas</h2> <p className="lead">Le corps compose avec la maladie, la ville avec sa rivière, l'ingénieur avec la matière. S'adapter, c'est faire de la ligne un appui : plier sans rompre, transformer la contrainte en méthode. C'est le second versant du thème : certaines limites ne se dépassent pas, elles s'apprivoisent, et ce renoncement apparent demande autant de courage que le dépassement.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mom" id="speakers">
          <div className="mwrap">
            <p className="cote">Speakers</p>
            <div className="colL">
              <h2 className="mom-title">Six noms s'apprêtent à franchir</h2>
              <p className="lead">Le 18 mars, six talks racontent la limite depuis la scène troyenne : 18 minutes chacun, pas une de plus. Les annonces tomberont une par une d'ici mars.</p>
            </div>
            <ol className="slist" data-line="avoid" data-line-flank="" data-line-margin="28" data-line-margin-m="14" aria-label="Les six intervenantes et intervenants de 2027, annonces à venir">
              <li className="sl-row"> <span className="sl-photo" aria-hidden="true" /> <span className="sp-id">Intervenant·e 01</span> <span className="sl-name" aria-hidden="true"><span className="redact" style={{ width: "4.5ch" }} /><span className="redact" style={{ width: "7ch" }} /></span> <span className="visually-hidden">Nom sous embargo</span> <span className="sp-status">annonce : à venir</span> </li>
              <li className="sl-row"> <span className="sl-photo" aria-hidden="true" /> <span className="sp-id">Intervenant·e 02</span> <span className="sl-name" aria-hidden="true"><span className="redact" style={{ width: "6ch" }} /><span className="redact" style={{ width: "5ch" }} /></span> <span className="visually-hidden">Nom sous embargo</span> <span className="sp-status">annonce : à venir</span> </li>
              <li className="sl-row"> <span className="sl-photo" aria-hidden="true" /> <span className="sp-id">Intervenant·e 03</span> <span className="sl-name" aria-hidden="true"><span className="redact" style={{ width: "5ch" }} /><span className="redact" style={{ width: "8.5ch" }} /></span> <span className="visually-hidden">Nom sous embargo</span> <span className="sp-status">annonce : à venir</span> </li>
              <li className="sl-row"> <span className="sl-photo" aria-hidden="true" /> <span className="sp-id">Intervenant·e 04</span> <span className="sl-name" aria-hidden="true"><span className="redact" style={{ width: "7.5ch" }} /><span className="redact" style={{ width: "4ch" }} /></span> <span className="visually-hidden">Nom sous embargo</span> <span className="sp-status">annonce : à venir</span> </li>
              <li className="sl-row"> <span className="sl-photo" aria-hidden="true" /> <span className="sp-id">Intervenant·e 05</span> <span className="sl-name" aria-hidden="true"><span className="redact" style={{ width: "5.5ch" }} /><span className="redact" style={{ width: "6.5ch" }} /></span> <span className="visually-hidden">Nom sous embargo</span> <span className="sp-status">annonce : à venir</span> </li>
              <li className="sl-row"> <span className="sl-photo" aria-hidden="true" /> <span className="sp-id">Intervenant·e 06</span> <span className="sl-name" aria-hidden="true"><span className="redact" style={{ width: "4ch" }} /><span className="redact" style={{ width: "9ch" }} /></span> <span className="visually-hidden">Nom sous embargo</span> <span className="sp-status">annonce : à venir</span> </li>
            </ol>
            <div className="colL more-row actions"> <a className="btn btn--ghost" href="/devenir-speaker/">Postuler comme speaker</a> <a className="link-more" href="/speakers/">Ouvrir les six fiches <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M9 18l6-6-6-6" /> </svg> </a> </div>
          </div>
        </section>

        <section className="mom" id="lieu">
          <div className="mwrap">
            <p className="cote">Le lieu</p>
            <div className="colL">
              <h2 className="mom-title">Une salle au bord du canal</h2>
              <p className="lead">Le Centre de Congrès de l'Aube, à un quart d'heure à pied de la gare et au ras du centre ancien, offre une scène unique et une acoustique dessinée pour la voix. Ici, la ligne plie.</p>
            </div>
            <figure className="m3-lieu" data-line="avoid" data-line-side="right" data-line-flank="" data-line-margin="28" data-line-margin-m="14">
              <div className="lieu-trio">
                <div className="lieu-photo">
                  <img src="/assets/img/lieu/centre-congres.webp" srcSet={"/assets/img/lieu/centre-congres-640.webp 640w,\n                    /assets/img/lieu/centre-congres-720.webp 720w,\n                    /assets/img/lieu/centre-congres-960.webp 960w,\n                    /assets/img/lieu/centre-congres.webp 1280w"} sizes="(min-width: 1024px) 500px, calc(94vw - 40px)" alt="La foule devant le Centre de Congrès de l'Aube, à Troyes" width="1280" height="957" loading="lazy" />
                  <p className="lieu-mot" aria-hidden="true">Le lieu</p>
                </div>
                <div className="lieu-scene">
                  <svg className="lieu-plan" viewBox="0 0 240 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"> <rect className="pl-bg" width="240" height="330" /> <g className="pl-rue pl-rue--fine"> <path d="M96 0 L150 92" /> <path d="M150 0 L204 62" /> <path d="M104 118 L96 330" /> <path d="M0 290 L240 268" /> </g> <g className="pl-rue"> <path d="M0 52 L240 30" /> <path d="M34 0 L58 330" /> <path d="M0 232 L240 210" /> </g> <path className="pl-canal" d="M168 0 C158 60 176 120 164 190 C156 240 174 290 168 330" /> <text className="pl-txt" x="66" y="42" transform="rotate(-5 66 42)">bd danton</text> <text className="pl-txt" x="40" y="96" transform="rotate(86 40 96)">rue de la paix</text> <text className="pl-txt" x="64" y="226" transform="rotate(-5 64 226)">rue charles gros</text> <text className="pl-txt" x="92" y="206" transform="rotate(88 92 206)">rue louis ulbach</text> <text className="pl-txt pl-txt--poi" x="14" y="140">théâtre de</text> <text className="pl-txt pl-txt--poi" x="14" y="151">champagne</text> <text className="pl-txt pl-txt--poi" x="188" y="98">cathédrale</text> <text className="pl-txt pl-txt--poi" x="186" y="158" transform="rotate(84 186 158)">le canal</text> <circle className="pl-ici-dot" cx="146" cy="178" r="6" /> <text className="pl-txt pl-txt--ici" x="58" y="182">vous êtes ici</text> <rect className="pl-fig" y="306" width="240" height="24" /> <text className="pl-txt" x="10" y="321">plan de situation</text> </svg>
                  <div className="lieu-map" id="lieu-map" aria-label="Carte interactive du quartier : Centre de Congrès de l'Aube, 2 rue Pierre Labonde, 10000 Troyes"> </div>
                </div>
                <div className="lieu-info">
                  <ul className="facts">
                    <li> <strong>Jusqu'à 750 personnes</strong> <span className="data">configuration auditorium</span> </li>
                    <li> <strong>À un quart d'heure à pied de la gare</strong> <span className="data">bus TCAT et parkings publics à proximité</span> </li>
                  </ul>
                  <div className="lieu-fiche">
                    <p className="lieu-fiche-kicker">Adresse</p>
                    <p className="lieu-fiche-nom">Centre de Congrès de l'Aube</p>
                    <p className="lieu-fiche-adresse">2 rue Pierre Labonde<br />10000 Troyes</p>
                    <a className="link-more" href={"https://www.google.com/maps/search/?api=1&query=Centre+de+Congr%C3%A8s+de+l%27Aube+Troyes"} target="_blank" rel="noopener">Voir sur la carte<span className="visually-hidden"> (nouvelle fenêtre)</span> <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M7 17L17 7M9 7h8v8" /> </svg> </a>
                  </div>
                </div>
              </div>
              <figcaption><span className="fig-id">le Centre de Congrès de l'Aube</span>, photo, plan de situation et carte</figcaption>
            </figure>
          </div>
        </section>

        <section className="mom" id="programme">
          <div className="mwrap">
            <p className="cote">Programme</p>
            <div className="colL">
              <h2 className="mom-title">La soirée, réglée au quart d'heure</h2>
              <p className="lead">L'Avant-Scène dès 18h00, premier talk à 19h30, dernier talk à 22h30. La feuille de salle tient en 6 temps.</p>
            </div>
            <ol className="tl" aria-label="Le déroulé de la soirée du 18 mars 2027">
              <li className="tl-row">
                <div className="tl-left">
                  <figure className="tl-ph" aria-hidden="true"> <img src="/assets/img/recrutement-980.webp" srcSet="/assets/img/recrutement-600.webp 600w, /assets/img/recrutement-980.webp 980w" sizes="(min-width: 1024px) 300px, 260px" alt="" width="980" height="490" loading="lazy" /> </figure>
                  <span className="tl-time">18h00</span>
                </div>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-title">L'Avant-Scène</p>
                  <p className="tl-desc">Rencontres associatives et professionnelles dans le hall : associations de l'UTT, entreprises (CV, stages, alternances), cocktail d'accueil et photo booth.</p>
                </div>
              </li>
              <li className="tl-row">
                <div className="tl-left">
                  <figure className="tl-ph" aria-hidden="true"> <img src="/assets/img/ouverture-1200.webp" srcSet="/assets/img/ouverture-600.webp 600w, /assets/img/ouverture-1200.webp 1200w" sizes="(min-width: 1024px) 300px, 260px" alt="" width="1200" height="600" loading="lazy" /> </figure>
                  <span className="tl-time">19h30</span>
                </div>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-title">Ouverture de la soirée</p>
                  <p className="tl-desc">Le thème est posé : franchir ou s'adapter&nbsp;?</p>
                </div>
              </li>
              <li className="tl-row">
                <div className="tl-left">
                  <figure className="tl-ph" aria-hidden="true"> <img src="/assets/img/talk1-1200.webp" srcSet="/assets/img/talk1-600.webp 600w, /assets/img/talk1-1200.webp 1200w" sizes="(min-width: 1024px) 300px, 260px" alt="" width="1200" height="600" loading="lazy" /> </figure>
                  <span className="tl-time">19h45</span>
                </div>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-title">Première session de talks</p>
                  <p className="tl-desc">Trois premières prises de parole.</p>
                </div>
              </li>
              <li className="tl-row">
                <div className="tl-left">
                  <figure className="tl-ph" aria-hidden="true"> <img src="/assets/img/entracte-1200.webp" srcSet="/assets/img/entracte-600.webp 600w, /assets/img/entracte-1200.webp 1200w" sizes="(min-width: 1024px) 300px, 260px" alt="" width="1200" height="600" loading="lazy" /> </figure>
                  <span className="tl-time">20h50</span>
                </div>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-title">Entracte</p>
                  <p className="tl-desc">Trente minutes pour confronter les premières idées, après une petite surprise.</p>
                </div>
              </li>
              <li className="tl-row">
                <div className="tl-left">
                  <figure className="tl-ph" aria-hidden="true"> <img src="/assets/img/talk2-1200.webp" srcSet="/assets/img/talk2-600.webp 600w, /assets/img/talk2-1200.webp 1200w" sizes="(min-width: 1024px) 300px, 260px" alt="" width="1200" height="600" loading="lazy" /> </figure>
                  <span className="tl-time">21h20</span>
                </div>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-title">Seconde session de talks</p>
                  <p className="tl-desc">Trois prises de parole pour finir de faire le tour de la ligne.</p>
                </div>
              </li>
              <li className="tl-row">
                <div className="tl-left">
                  <figure className="tl-ph" aria-hidden="true"> <img src="/assets/img/cocktail-1200.webp" srcSet="/assets/img/cocktail-600.webp 600w, /assets/img/cocktail-1200.webp 1200w" sizes="(min-width: 1024px) 300px, 260px" alt="" width="1200" height="600" loading="lazy" /> </figure>
                  <span className="tl-time">22h30</span>
                </div>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-title">Pot VIP</p>
                  <p className="tl-desc">Un moment privilégié pour rencontrer les intervenantes et intervenants autour d'un verre.</p>
                </div>
              </li>
            </ol>
            <p className="more-row"> <a className="link-more" href="/programme/">Lire la feuille de salle complète <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M9 18l6-6-6-6" /> </svg> </a> </p>
          </div>
        </section>

        <section className="mom mom--frise" id="dixieme-edition" data-line-flank="">
          <div className="mwrap">
            <p className="cote">Dixième édition</p>
            <div className="colL">
              <h2 className="mom-title">La ligne vient de loin</h2>
              <p className="lead">Neuf éditions, une seule scène. Depuis 2016, l'équipe s'est donnée pour mission de faire rayonner les idées et les passions.</p>
            </div>
            <p className="fr-caption">L'album des éditions · 2016 à 2027 · <span className="fr-fil">les affiches au fil de la ligne</span><span className="fr-swipe">glissez pour parcourir les affiches</span></p>
            <ol className="album" data-line="turn" aria-label="L'album des éditions TEDxUTTroyes, de 2016 à 2027">
              <li className="alb-item" style={{ "--c": "1", "--th": "0" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2016/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2016/visuel.webp" alt="Affiche de l'édition 2016 : Shape the future" width="840" height="840" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2016/"><span className="fr-y">2016</span><span className="fr-t" lang="en">Shape the future</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "2", "--th": "0.08" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2017/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2017/visuel.webp" alt="Affiche de l'édition 2017 : To the Limits and Beyond" width="840" height="840" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2017/"><span className="fr-y">2017</span><span className="fr-t" lang="en">To the Limits and Beyond</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "3", "--th": "0.16" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2019/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2019/affiche.webp" alt="Affiche de l'édition 2019 : Thinking outside the box" width="595" height="842" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2019/"><span className="fr-y">2019</span><span className="fr-t" lang="en">Thinking outside the box</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "4", "--th": "0.24" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2021/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2021/affiche.webp" alt="Affiche de l'édition 2021 : Changing codes" width="840" height="840" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2021/"><span className="fr-y">2021</span><span className="fr-t" lang="en">Changing codes</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "5", "--th": "0.32" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2022/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2022/affiche.webp" alt="Affiche de l'édition 2022 : Circulation" width="840" height="1188" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2022/"><span className="fr-y">2022</span><span className="fr-t">Circulation</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "6", "--th": "0.40" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2023/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2023/affiche.webp" alt="Affiche de l'édition 2023 : Impacting our world" width="840" height="1188" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2023/"><span className="fr-y">2023</span><span className="fr-t" lang="en">Impacting our world</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "7", "--th": "0.48" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2024/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2024/affiche.webp" alt="Affiche de l'édition 2024 : Le monde de demain" width="840" height="1188" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2024/"><span className="fr-y">2024</span><span className="fr-t">Le monde de demain</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "8", "--th": "0.56" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2025/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2025/affiche.webp" alt="Affiche de l'édition 2025 : Réveiller l'avenir" width="840" height="1188" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2025/"><span className="fr-y">2025</span><span className="fr-t">Réveiller l'avenir</span></a></span>
              </li>
              <li className="alb-item" style={{ "--c": "9", "--th": "0.64" } as React.CSSProperties}>
                <figure className="alb-img"> <a href="/editions/edition-2026/" tabIndex={-1} aria-hidden="true"> <img src="/assets/img/editions/2026/affiche.webp" alt="Affiche de l'édition 2026 : Un futur à bâtir" width="840" height="1233" loading="lazy" /> </a> </figure>
                <span className="alb-dot" aria-hidden="true" />
                {' '}
                <span className="alb-lbl"><a href="/editions/edition-2026/"><span className="fr-y">2026</span><span className="fr-t">Un futur à bâtir</span></a></span>
              </li>
              <li className="alb-item alb-item--end" style={{ "--c": "10", "--th": "0.72" } as React.CSSProperties}> <span className="alb-end-label"> <span className="fr-y">2027</span> <span className="fr-t">Franchir ou s'adapter&nbsp;?</span> <span className="fr-end-note">Dixième édition · 18 mars 2027 · vous êtes ici</span> </span> <span className="alb-dot alb-dot--end" data-line="drop" aria-hidden="true" /> </li>
            </ol>
            <figure className="arch">
              <ul className="arch-strip">
                <li><img src="/assets/img/editions/2024/galerie/01.webp" alt="La scène du TEDxUTTroyes 2024" width="1400" height="933" loading="lazy" /></li>
                <li><img src="/assets/img/editions/2023/galerie/04.webp" alt="Le public de l'édition 2023" width="1400" height="933" loading="lazy" /></li>
                <li><img src="/assets/img/editions/2024/galerie/03.webp" alt="Un talk de l'édition 2024" width="1400" height="933" loading="lazy" /></li>
                <li><img src="/assets/img/editions/2023/galerie/07.webp" alt="Karim Hechmi sur la scène de l'édition 2023" width="1400" height="933" loading="lazy" /></li>
                <li><img src="/assets/img/editions/2024/galerie/06.webp" alt="Un moment de l'édition 2024" width="1400" height="933" loading="lazy" /></li>
                <li><img src="/assets/img/editions/2023/galerie/09.webp" alt="L'équipe organisatrice de l'édition 2023" width="1400" height="933" loading="lazy" /></li>
              </ul>
              <figcaption> Les éditions 2023 et 2024 photographiées par <a href="https://www.instagram.com/argentiqueutt/" target="_blank" rel="noopener">Argentique UTT</a> </figcaption>
            </figure>
            <ul className="data-lines" data-line="avoid" data-line-margin="28" data-line-margin-m="14" aria-label="La dixième édition en chiffres">
              <li><strong>61</strong><span>talks partagés sur la scène troyenne depuis 2016</span></li>
              <li><strong>2500</strong><span>spectateurs cumulés sur 9 éditions</span></li>
              <li><strong>750</strong><span>fauteuils le 18 mars 2027, pas un de plus</span></li>
            </ul>
            <p className="colL more-row"> <a className="link-more" href="/editions/">Ouvrir le registre des éditions <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M9 18l6-6-6-6" /> </svg> </a> </p>
          </div>
        </section>

        <section className="mom mom--tedx" id="tedx">
          <div className="mwrap">
            <p className="cote">Le programme TEDx</p>
            <div className="colL">
              <h2 className="h-md">Qu'est-ce que TEDx&nbsp;?</h2>
              <p className="lead">TED est une organisation à but non lucratif dédiée à la diffusion d'idées, généralement sous la forme de courtes conférences (18 minutes maximum) données par des experts, chercheurs, entrepreneurs ou artistes, autour de la devise « idées qui méritent d'être partagées ».<br /><br /> Dans cet esprit, TED a créé le programme TEDx, qui permet à des communautés locales et indépendantes d'organiser leurs propres événements pour recréer une expérience proche de celle des conférences TED. Chaque événement TEDx est organisé de façon autonome, sous licence de TED, mais respecte le même format et les mêmes valeurs.</p>
              <div className="actions more-row"> <a className="btn btn--ghost" href="https://www.ted.com/tedx" target="_blank" rel="noopener">Le programme TEDx : ted.com/tedx<span className="visually-hidden"> (nouvelle fenêtre)</span> <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"> <path d="M7 17L17 7M9 7h8v8" /> </svg> </a> </div>
            </div>
            <figure className="tedx-logo" data-line="avoid" data-line-side="right" data-line-exit="tight" data-line-margin="28" data-line-margin-m="14"> <img src="/assets/img/logo-white.png" alt="TEDxUTTroyes" width="500" height="105" loading="lazy" /> </figure>
          </div>
        </section>

        <section className="final-cta" id="billetterie">
          <div className="mwrap">
            <p className="cote">Billetterie</p>
            <div className="colL">
              <h2 className="final-title">La salle s'arrête à 750 fauteuils. C'est la seule limite de la soirée que personne ne franchira.</h2>
            </div>
            <div className="final-plug">
              <a className="btn btn--primary" data-line="plug" href="https://www.billetweb.fr/tedxuttroyes-2027-10e-edition" target="_blank" rel="noopener">Réserver ma place</a>
              <p className="final-note">Billetterie hébergée sur Billetweb. Aucune donnée n'est collectée sur ce site.</p>
            </div>
          </div>
        </section>
        </main>

        <PiedDePage finale />
      </div>

      <Invitation />
    </>
  );
}
