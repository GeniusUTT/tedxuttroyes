/* TEDxUTTroyes 2027 - script principal ("Le releve")
   Zero dependance, charge en defer.
   Modules : etat du header, interlude de l'accueil, filigrane de la
   dixieme edition, menu mobile accessible, telescripteur du compte a
   rebours, trace du dixieme baton, invitation Instagram. L'allumage de la feuille de salle de l'accueil est
   pilote par line.js (la pointe du trait franchit les pastilles). */

(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     Header : fond plus dense des que la page defile
     ------------------------------------------------------------------ */
  var header = doc.querySelector(".site-header");
  if (header) {
    var scrolledFlag = false;
    var onScroll = function () {
      var scrolled = window.scrollY > 4;
      if (scrolled !== scrolledFlag) {
        scrolledFlag = scrolled;
        header.classList.toggle("is-scrolled", scrolled);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     Menu mobile : bouton burger, fermeture Echap, focus gere
     ------------------------------------------------------------------ */
  var toggle = doc.querySelector(".nav-toggle");
  var menu = doc.getElementById("menu-mobile");

  if (toggle && menu) {
    var focusablesSel = "a[href], button:not([disabled])";
    var menuOpen = false;

    var openMenu = function () {
      menuOpen = true;
      menu.removeAttribute("hidden");
      doc.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      window.requestAnimationFrame(function () {
        menu.classList.add("is-open");
      });
      var first = menu.querySelector(focusablesSel);
      if (first) {
        first.focus();
      }
    };

    var closeMenu = function (refocus) {
      menuOpen = false;
      menu.classList.remove("is-open");
      doc.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      window.setTimeout(function () {
        if (!menuOpen) {
          menu.setAttribute("hidden", "");
        }
      }, 260);
      if (refocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener("click", function () {
      if (menuOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeMenu(false);
      }
    });

    doc.addEventListener("keydown", function (event) {
      if (!menuOpen) {
        return;
      }
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key === "Tab") {
        var items = menu.querySelectorAll(focusablesSel);
        if (!items.length) {
          return;
        }
        var firstItem = items[0];
        var lastItem = items[items.length - 1];
        if (event.shiftKey && doc.activeElement === firstItem) {
          event.preventDefault();
          lastItem.focus();
        } else if (!event.shiftKey && doc.activeElement === lastItem) {
          event.preventDefault();
          firstItem.focus();
        }
      }
    });

    /* Le seuil ou la barre complete remplace le burger : 1160 px
       depuis l'arrivee du bouton Nous rejoindre (2026-08-28), et il
       doit rester d'accord avec les trois blocs media du header en
       section 07 de la feuille. */
    var desktopQuery = window.matchMedia("(min-width: 1160px)");
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", function (mq) {
        if (mq.matches && menuOpen) {
          closeMenu(false);
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     Telescripteur : compte a rebours en une seule ligne mono.

     Deux cibles successives, toutes deux figees en UTC (aucun calcul de
     fuseau cote client) :

     1. la revelation, mardi 10 novembre 2026 a 16h00 a Paris. L'heure
        d'hiver est revenue le 25 octobre (UTC+1), soit 15h00 UTC. Quand
        elle tombe, le telescripteur demande a reveal-v4.js de devoiler la
        page, puis enchaine sur la cible suivante ;
     2. le jour J, jeudi 18 mars 2027 a 18h00 (ouverture des portes et
        mini forum de recrutement), heure d'hiver aussi, soit 17h00 UTC.

     Une page ouverte depuis longtemps bascule donc toute seule, et une
     page ouverte apres la revelation part directement sur le jour J.
     ------------------------------------------------------------------ */
  var tickerValue = doc.getElementById("ticker-value");
  if (tickerValue) {
    var REVELATION = window.TEDX_REVEAL
      ? window.TEDX_REVEAL.at
      : Date.UTC(2026, 10, 10, 15, 0, 0);
    var JOUR_J = Date.UTC(2027, 2, 18, 17, 0, 0);
    var DAY = 86400000;
    var HOUR = 3600000;
    var MINUTE = 60000;
    var tickerLabel = doc.querySelector(".ticker-label");
    var timerId = 0;
    var target = Date.now() >= REVELATION ? JOUR_J : REVELATION;

    var pad = function (value) {
      return value < 10 ? "0" + value : String(value);
    };

    var tick = function () {
      var diff = target - Date.now();
      if (diff <= 0) {
        if (target === REVELATION) {
          /* L'heure dite : le site retrouve sa version d'origine, et le
             compte a rebours reprend sa course vers le jour J. */
          if (window.TEDX_REVEAL) {
            window.TEDX_REVEAL.run();
          }
          target = JOUR_J;
          tick();
          return;
        }
        window.clearInterval(timerId);
        if (tickerLabel) {
          tickerLabel.textContent = "C'est ce soir";
        }
        tickerValue.textContent = "La soirée commence à 18h00";
        return;
      }
      var days = Math.floor(diff / DAY);
      var hours = Math.floor((diff % DAY) / HOUR);
      var minutes = Math.floor((diff % HOUR) / MINUTE);
      var seconds = Math.floor((diff % MINUTE) / 1000);
      tickerValue.textContent =
        "J-" + days + " · " + pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
    };

    tick();
    if (target - Date.now() > 0) {
      timerId = window.setInterval(tick, 1000);
    }
  }

  /* ------------------------------------------------------------------
     L'interlude : le panneau fixe qui recouvre le contenu entre le
     seuil et le theme. Son opacite suit la course de l'espaceur pose
     dans le flux.

     On lit la position de l'espaceur A L'ECRAN (getBoundingClientRect)
     et non le scroll : sur l'accueil en bureau, le contenu est translate
     par line.js avec un lissage et des fenetres de gel, et le rect en
     tient compte tout seul. Le panneau reste donc d'accord avec le
     contenu quel que soit le regime.
     ------------------------------------------------------------------ */
  var interlude = doc.querySelector(".interlude");
  var espace = doc.querySelector(".interlude-espace");
  if (interlude && espace && !reduceMotion.matches) {
    var clamp01 = function (v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    };
    var lisse = function (v) {
      return v * v * (3 - 2 * v);
    };
    var video = interlude.querySelector(".interlude-mark");
    var cibleVideo = -1;

    /* Un seul deplacement a la fois. Sans ce garde-fou, chaque image de
       defilement empile une demande et la video hoquette. */
    var poserVideo = function () {
      if (!video || video.seeking || cibleVideo < 0) {
        return;
      }
      if (Math.abs(video.currentTime - cibleVideo) > 0.02) {
        try {
          video.currentTime = cibleVideo;
        } catch (e) {}
      }
    };

    if (video) {
      video.addEventListener("seeked", poserVideo);
    }
    var rafInter = 0;
    var jusqua = 0;
    var derniere = -1;
    var dernierZoom = -1;
    var vu = 0;

    var majInterlude = function () {
      var r = espace.getBoundingClientRect();
      if (!r.height) {
        return;
      }
      var vh = window.innerHeight;
      /* Une seule course, du moment ou l'espaceur pointe par le bas de
         l'ecran (q = 0) a celui ou il en sort par le haut (q = 1), et
         un trapeze dessus : le panneau se leve, TIENT, puis s'efface.

         Ce qui passe derriere pendant la levee et la sortie n'a pas
         d'importance : le panneau est opaque, il masque tout. Ce qui
         compte est le palier, ou l'opacite vaut 1 franchement, sans
         quoi le contenu transparait sans arret et l'interlude ne tient
         jamais l'ecran. Les bornes sont des fractions de la course :
         elles suivent l'espaceur si on change sa hauteur.

         Trois choses se jouent sur cette meme course : le panneau se
         leve (0 a 0,34), il tient (0,34 a 0,60), il part (0,60 a 0,86) ;
         le zoom epaissit LA ligne de la page puis la rend a son trait ;
         et la video se deroule au fil du defilement, pas au fil du
         temps. */
      var total = r.height + vh;
      var q = clamp01((vh - r.top) / total);

      /* Une fois par jour : des que le panneau a tenu l'ecran, on note
         l'instant. Le script en tete de l'accueil (app/(accueil)/layout.tsx) relit cette date au
         chargement et ne saute l'interlude que si elle a moins de
         vingt-quatre heures (86 400 000 ms), sinon il le rejoue. Le
         temoin s'ecrit ici et non au chargement : quelqu'un qui repart
         du seuil sans avoir defile jusque-la n'a rien vu, il aura droit
         au panneau. */
      if (!vu && q > 0.5) {
        vu = 1;
        try {
          localStorage.setItem("tedx-interlude-vu", String(Date.now()));
        } catch (e) {}
      }
      var o = Math.min(
        lisse(clamp01(q / 0.34)),
        1 - lisse(clamp01((q - 0.60) / 0.26))
      );
      if (Math.abs(o - derniere) > 0.004) {
        derniere = o;
        interlude.style.opacity = o.toFixed(3);
      }

      /* Le zoom : une bosse sur la course, qui pousse puis se retire
         avant le depart du panneau. Il porte sur LA ligne de la page,
         pas sur un trait de decor : --ligne-zoom part sur html, la
         feuille epaissit le path du SVG. La scene, elle, s'avance d'un
         cran pour accompagner le geste. */
      var z = Math.min(
        lisse(clamp01((q - 0.12) / 0.26)),
        1 - lisse(clamp01((q - 0.56) / 0.26))
      );
      if (Math.abs(z - dernierZoom) > 0.004) {
        dernierZoom = z;
        interlude.style.setProperty("--zoom", z.toFixed(3));
        doc.documentElement.style.setProperty("--ligne-zoom", z.toFixed(3));
      }

      /* La video de la marque. Son src n'est pose qu'a l'approche, elle
         ne coute donc rien tant qu'on ne descend pas jusqu'ici. Muette
         et playsinline, elle n'est jamais lue : on ne fait que la
         deplacer dans le temps.

         Deux fichiers, choisis a l'usage : la marque fait 391 px de
         large en bureau et 140 px sur telephone, servir la grande
         version a un telephone serait une facture pour rien. Le seuil
         est celui du repli empile de la feuille, les deux doivent
         rester d'accord.

         Le format est du H.264 en MP4, pas du VP9 en WebM : c'est le
         seul que tous les appareils lisent, iPhone compris, et il se
         trouve qu'il est ici plus leger a qualite egale. */
      if (video) {
        if (q > 0.02 && !video.getAttribute("src")) {
          var petit = video.getAttribute("data-src-petit");
          var choisi = petit && window.matchMedia("(max-width: 767px)").matches
            ? petit
            : video.getAttribute("data-src");
          video.setAttribute("src", choisi);
          video.load();
        }
        /* Elle ne se joue pas, elle se deroule : sa position dans le
           temps suit la position dans la page, du debut du passage a sa
           fin. Defiler vite la fait defiler vite, remonter la fait
           revenir en arriere. Elle reste donc en pause, on ne fait que
           deplacer currentTime.

           On ne lance jamais un deplacement pendant qu'un autre est en
           cours : les demandes s'empileraient et la lecture saccaderait.
           La cible est gardee de cote, et l'evenement seeked rattrape ce
           qui a bouge entre-temps. Le fichier etant tout en images cles
           (voir plus bas), chaque deplacement est immediat.

           Cela demande un serveur qui accepte les requetes Range, sans
           quoi le deplacement echoue et la video reste sur sa premiere
           image. Apache le fait ; le http.server de Python, non (d'ou
           .claude/serveur-range.py pour les essais en local). */
        if (video.readyState >= 1 && video.duration) {
          cibleVideo = clamp01(q / 0.86) * video.duration;
          poserVideo();
        }
      }
    };

    var boucle = function () {
      majInterlude();
      rafInter = Date.now() < jusqua ? window.requestAnimationFrame(boucle) : 0;
    };

    /* On continue un peu apres le dernier evenement : la translation du
       contenu est lissee (lerp), elle met quelques images a se poser. */
    var reveiller = function () {
      jusqua = Date.now() + 400;
      if (!rafInter) {
        rafInter = window.requestAnimationFrame(boucle);
      }
    };

    window.addEventListener("scroll", reveiller, { passive: true });
    window.addEventListener("resize", reveiller, { passive: true });
    majInterlude();
  }

  /* ------------------------------------------------------------------
     Les deux gouttieres, republiees en pixels sur html.

     Au-dela de 1920 px la page se centre et le body prend la gouttiere
     en marge interieure. Les blocs qui peignent un fond pleine largeur
     doivent pouvoir la traverser, mais ils ne peuvent pas lire
     --gouttiere : sa definition contient un pourcentage, qui se
     resoudrait contre leur propre bloc conteneur et donnerait zero. On
     relit donc la marge du body, deja resolue par le navigateur, et on
     la republie telle quelle. La feuille reste seule a decider de la
     valeur.
     ------------------------------------------------------------------ */
  var majGouttieres = function () {
    var cs = window.getComputedStyle(doc.body);
    var st = doc.documentElement.style;
    st.setProperty("--g-l", cs.paddingLeft);
    st.setProperty("--g-r", cs.paddingRight);
  };
  majGouttieres();
  window.addEventListener("resize", majGouttieres, { passive: true });

  /* ------------------------------------------------------------------
     Le filigrane de la dixieme edition : le X moire en fond, du premier
     versant du theme jusqu'a la billetterie.

     Le geste : la fenetre de l'ecran parcourt le dessin du haut vers sa
     base. Au sommet de la zone on voit le haut du X, au bas on voit sa
     base. Cela demande un dessin plus haut que l'ecran (la feuille lui
     donne deux hauteurs d'ecran), sans quoi il n'y aurait rien a
     parcourir.

     IL SUIT LA BARRE DE DEFILEMENT, PAS LE CONTENU (demande de Baptiste
     le 2026-08-30). C'est tout ce que ce module lit : pageYOffset. Il
     ne regarde jamais la position du contenu a l'ecran, qui est
     translatee et lissee par line.js sur l'accueil en bureau. Deux
     consequences voulues : le filigrane continue d'avancer pendant les
     fenetres de gel, quand la page est figee et que la pointe du trait
     balaie une horizontale ; et il n'a plus rien a rattraper, son
     mouvement est le meme sur toutes les plateformes.

     Les bornes se prennent en FRACTION de la course, pas en pixels : en
     regime virtuel la barre est plus longue que le contenu de tout le
     budget de gel, les deux axes ne se superposent pas. La zone occupe
     donc la meme fraction de la barre qu'elle occupe du contenu.

     L'APPARITION EST UNE AUTRE AFFAIRE QUE LA COURSE, et elle ne se
     calcule pas : elle s'observe. Un IntersectionObserver pose sur la
     section Franchir dit exactement quand le X doit etre la, avec ou
     sans l'ecran de presentation de la ligne, en regime virtuel comme
     en flux normal. La fraction, elle, se trompait d'environ huit cents
     pixels sur cette borne, parce que le budget de gel n'est pas
     reparti proportionnellement : le X finissait son apparition bien
     avant Franchir. Sur la course du dessin le meme ecart ne pese que
     quelques dizaines de pixels, invisible, la fraction y reste donc.

     Une fois allume, il le reste : il n'y a pas de disparition a
     l'arrivee sur la billetterie (demande de Baptiste le 2026-08-30).
     Le X accompagne la fin de la page et le pied de page.
     ------------------------------------------------------------------ */
  var fond = doc.querySelector(".fond-marque");
  var fondWrap = doc.querySelector(".jscroll");
  var fondMain = doc.getElementById("contenu");
  /* La zone : sur l'accueil, du premier versant du theme a la
     billetterie. Ailleurs, le contenu entier de la page : une page
     interieure n'a pas de seuil pleine page a menager, le filigrane y
     est la des le titre. */
  var fondA = doc.getElementById("moment-2") || fondMain;
  var fondB = doc.getElementById("billetterie") || fondMain;
  if (fond && fondA && fondB && fondMain) {
    var fondImg = fond.querySelector("img");
    var sDebut = 0;
    var sFin = 0;
    var fondY = null;
    var rafFond = 0;
    var fondJusqua = 0;
    /* Le defilement minimum, en hauteurs de dessin, sous lequel le
       parallaxe est fige. Voir majFond. */
    var FOND_COURSE = 1;
    /* Sa propre borne : celle de l'interlude n'est affectee que si ce
       module-la tourne, et il ne tourne pas en reduced motion. */
    var borne = function (v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    };

    /* Position d'un bloc dans le contenu, en remontant la chaine des
       parents positionnes. Sur l'accueil en bureau elle s'arrete au
       wrapper, qui est fixe : on obtient la position dans le contenu
       translate. Ailleurs elle remonte jusqu'au document. */
    var offsetTotal = function (el) {
      var y = 0;
      while (el) {
        y += el.offsetTop;
        el = el.offsetParent;
      }
      return y;
    };

    var mesurerFond = function () {
      var vh = window.innerHeight;
      var haut = offsetTotal(fondA);
      var bas = offsetTotal(fondB) + fondB.offsetHeight;
      var courseContenu = Math.max(
        1,
        (fondWrap ? fondWrap.offsetHeight : doc.documentElement.scrollHeight) - vh
      );
      var courseBarre = Math.max(1, doc.documentElement.scrollHeight - vh);
      var f0 = haut / courseContenu;
      var f1 = (bas - vh) / courseContenu;
      if (f1 < f0 + 0.01) {
        f1 = f0 + 0.01;
      }
      sDebut = f0 * courseBarre;
      sFin = f1 * courseBarre;
    };

    var majFond = function () {
      if (sFin <= sDebut || !fondImg) {
        return;
      }
      var hImg = fondImg.offsetHeight;
      if (!hImg) {
        return;
      }
      var vh = window.innerHeight;
      var p = borne((window.pageYOffset - sDebut) / (sFin - sDebut));
      /* Le parallaxe ne se joue que si la page en a la place. La fenetre
         doit parcourir hImg - vh pixels de dessin ; si la zone offre
         moins de defilement que la hauteur du dessin, le X file plus
         vite que la moitie de la page et le geste devient une glissade
         (demande de Baptiste le 2026-08-30). On le fige alors, comme en
         reduced motion : la fenetre se pose au milieu du dessin, sur la
         croisee du X, et n'en bouge plus.

         FOND_COURSE est le seul reglage : 1 exige une hauteur de dessin
         de defilement (le X ne depasse jamais la moitie de la vitesse de
         la page), 1,5 ou 2 rendent la regle plus severe et figent
         davantage de pages.

         L'apparition, elle, reste pilotee par p dans les deux cas : sans
         cela le filigrane se verrait sur le seuil et sur le pied de
         page. */
      var hFige = hImg - vh <= 0 || sFin - sDebut < hImg * FOND_COURSE;
      var pPan = reduceMotion.matches || hFige ? 0.5 : p;
      var y = Math.round(-pPan * (hImg - vh));
      if (y !== fondY) {
        fondY = y;
        fondImg.style.setProperty("--fond-y", y + "px");
      }
    };

    var boucleFond = function () {
      majFond();
      rafFond = Date.now() < fondJusqua ? window.requestAnimationFrame(boucleFond) : 0;
    };

    /* On replace le filigrane des l'evenement de defilement, et la
       boucle prend le relais le temps de l'inertie : sur un telephone,
       le defilement continue apres le doigt sans forcement emettre un
       evenement par image. */
    var reveillerFond = function () {
      majFond();
      fondJusqua = Date.now() + 300;
      if (!rafFond) {
        rafFond = window.requestAnimationFrame(boucleFond);
      }
    };

    var refaireFond = function () {
      mesurerFond();
      majFond();
    };

    window.addEventListener("scroll", reveillerFond, { passive: true });
    window.addEventListener("resize", function () {
      refaireFond();
      reveillerFond();
    }, { passive: true });
    /* La geometrie bouge encore apres le premier rendu (polices, images,
       spacer du regime virtuel pose par line.js) : on remesure a chaque
       changement de taille du contenu, et une derniere fois au
       chargement complet. */
    if (window.ResizeObserver) {
      new window.ResizeObserver(refaireFond).observe(fondWrap || fondMain);
    }
    /* Le script peut arriver apres load (injecte apres l'hydratation). */
    if (doc.readyState !== "complete") {
      window.addEventListener("load", refaireFond);
    }
    refaireFond();

    /* L'apparition : des que le premier versant du theme touche l'ecran,
       et pour de bon. Le test sur top < 0 rattrape le cas ou la section
       est deja passee au-dessus (rechargement au milieu de la page) ;
       au-dessus d'elle, le X reste eteint, il n'a rien a faire sur le
       seuil. */
    if ("IntersectionObserver" in window) {
      new window.IntersectionObserver(
        function (entrees) {
          for (var k = 0; k < entrees.length; k++) {
            var e = entrees[k];
            fond.classList.toggle(
              "fond-marque--on",
              e.isIntersecting || e.boundingClientRect.top < 0
            );
          }
        },
        /* Le quart bas de l'ecran ne compte pas : sans l'ecran de
           presentation de la ligne, Franchir commence pile au bas du
           premier ecran et le X s'allumerait des le seuil. Il s'allume
           donc quand la section est montee d'un quart, et le fondu de
           0,7 s se termine pendant qu'elle finit d'arriver. */
        { rootMargin: "0px 0px -25% 0px" }
      ).observe(fondA);
    }
  }

  /* ------------------------------------------------------------------
     Le dixieme baton : le trait rouge du tally se trace une fois,
     quand la figure entre dans le viewport.
     ------------------------------------------------------------------ */
  var tally = doc.querySelector(".tally");
  if (tally) {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      tally.classList.add("is-in");
    } else {
      var tallyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              tallyObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      tallyObserver.observe(tally);
    }
  }

  /* ------------------------------------------------------------------
     La frise du programme, en bureau : la ligne progresse le long des
     etapes et allume chaque pastille au passage. Sur telephone, c'est
     line.js qui trace la ligne et allume les pastilles.
     ------------------------------------------------------------------ */
  var soir = doc.querySelector(".soir");
  if (soir) {
    var soirLarge = window.matchMedia("(min-width: 1024px)");
    var soirEtapes = soir.querySelectorAll(".soir-etape");
    var soirRaf = 0;

    var soirSuivre = function () {
      soirRaf = 0;
      if (!soirLarge.matches || reduceMotion.matches) {
        soir.classList.remove("soir--vive");
        return;
      }
      soir.classList.add("soir--vive");
      var pointe = window.innerHeight * 0.55;
      var boite = soir.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (pointe - boite.top) / Math.max(1, boite.height)));
      soir.style.setProperty("--soir-p", p.toFixed(4));
      for (var i = 0; i < soirEtapes.length; i++) {
        var pastille = soirEtapes[i].querySelector(".tl-dot").getBoundingClientRect();
        soirEtapes[i].classList.toggle("is-on", pastille.top + pastille.height / 2 <= pointe);
      }
    };

    var soirDemander = function () {
      if (!soirRaf) {
        soirRaf = window.requestAnimationFrame(soirSuivre);
      }
    };

    window.addEventListener("scroll", soirDemander, { passive: true });
    window.addEventListener("resize", soirDemander, { passive: true });
    soirDemander();
  }

  /* ------------------------------------------------------------------
     Le bouton de reservation du programme, sur telephone : il colle au
     bas de l'ecran puis se pose dans l'appel final. Il est pose quand il
     coincide avec son repere immobile (.resa-prise).
     ------------------------------------------------------------------ */
  var resa = doc.querySelector(".resa-fixe");
  var resaPrise = doc.querySelector(".resa-prise");
  if (resa && resaPrise) {
    var resaBouton = resa.querySelector(".btn");
    var resaRaf = 0;

    var resaSuivre = function () {
      resaRaf = 0;
      var ecart = resaPrise.getBoundingClientRect().top - resaBouton.getBoundingClientRect().top;
      resa.classList.toggle("resa--posee", Math.abs(ecart) < 2);
    };

    var resaDemander = function () {
      if (!resaRaf) {
        resaRaf = window.requestAnimationFrame(resaSuivre);
      }
    };

    window.addEventListener("scroll", resaDemander, { passive: true });
    window.addEventListener("resize", resaDemander, { passive: true });
    resaDemander();
  }

  /* ------------------------------------------------------------------
     L'invitation Instagram (demande de Baptiste le 2026-11-02, a la
     place de l'icone de l'en-tete) : une carte fixe, en bas de l'ecran
     sur telephone, en bas a droite en bureau, qui invite a suivre le
     compte et a partager la page.

     Quand : apres un ecran defile. Sur l'accueil, elle attend que le
     premier versant du theme (#moment-2) passe les trois quarts de
     l'ecran, comme le filigrane : avant, il y a le seuil, le voile et
     l'interlude, qu'elle ne doit pas recouvrir. Sur une page qui n'offre
     pas un ecran de defilement (la 404), elle vient au bout de 12 s.

     Le contour : un rect SVG dont le trait rouge se dessine d'une seule
     passe, puis reste. Son perimetre est mesure ici, en pixels, plutot
     que confie a pathLength, que Safari a longtemps mal lu sur un rect.
     Une fois le trace fini, invite-trace retire les tirets : le contour
     tient alors quelle que soit la taille que prend la carte ensuite
     (rotation du telephone).

     La memoire : fermee a la croix, ou quittee par le lien Instagram ou
     un partage abouti, elle ne revient pas avant sept jours. Le temoin
     tedx-invite-vue est une date, dans la memoire locale, decrit dans
     les mentions legales avec les trois autres. Tant qu'elle n'est pas
     fermee, elle revient d'une page a l'autre.
     ------------------------------------------------------------------ */
  var invite = doc.getElementById("invite");
  if (invite) {
    var INVITE_CLE = "tedx-invite-vue";
    var INVITE_DUREE = 7 * 864e5;
    var inviteVue = false;
    try {
      var inviteDate = +localStorage.getItem(INVITE_CLE);
      inviteVue = !!inviteDate && Date.now() - inviteDate < INVITE_DUREE;
    } catch (e) { }

    var inviteTrait = invite.querySelector(".invite-trait rect");
    var inviteEtat = invite.querySelector(".invite-etat");
    var inviteMontree = false;

    var inviteRetenir = function () {
      try {
        localStorage.setItem(INVITE_CLE, String(Date.now()));
      } catch (e) { }
    };

    var inviteMontrer = function () {
      if (inviteMontree) return;
      inviteMontree = true;
      invite.hidden = false;
      /* Le SVG est rentre de 1,25 px de chaque cote, pour que le trait
         de 2,5 px tienne entier dans la carte. */
      var b = invite.getBoundingClientRect();
      var perimetre = 2 * (b.width + b.height - 5);
      invite.style.setProperty("--invite-p", perimetre.toFixed(1));
      void invite.offsetWidth;
      invite.classList.add("invite-on");
      if (reduceMotion.matches || !inviteTrait) {
        invite.classList.add("invite-trace");
        return;
      }
      var fin = function (ev) {
        if (ev.propertyName !== "stroke-dashoffset") return;
        inviteTrait.removeEventListener("transitionend", fin);
        invite.classList.add("invite-trace");
      };
      inviteTrait.addEventListener("transitionend", fin);
    };

    var inviteFermer = function () {
      inviteRetenir();
      invite.classList.remove("invite-on");
      window.setTimeout(function () {
        invite.hidden = true;
      }, reduceMotion.matches ? 0 : 400);
    };

    invite.querySelector(".invite-fermer").addEventListener("click", inviteFermer);
    invite.querySelector(".invite-suivre").addEventListener("click", inviteFermer);
    invite.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") inviteFermer();
    });

    /* Le partage : la feuille de partage du systeme quand elle existe
       (telephones, Safari, Edge), sinon l'adresse copiee dans le
       presse-papiers. On partage la page en cours, sans parametre ni
       ancre. */
    invite.querySelector(".invite-partage").addEventListener("click", function () {
      var url = location.origin + location.pathname;
      var dire = function (t) {
        inviteEtat.textContent = t;
      };
      if (navigator.share) {
        navigator.share({ title: doc.title, url: url }).then(
          function () {
            inviteRetenir();
            dire("Merci pour le partage !");
          },
          function () { }
        );
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          function () {
            dire("Lien copié, il ne reste qu'à le coller.");
          },
          function () {
            dire("Adresse de la page : " + url);
          }
        );
        return;
      }
      dire("Adresse de la page : " + url);
    });

    if (!inviteVue) {
      var inviteMoment = doc.getElementById("moment-2");
      if (inviteMoment && "IntersectionObserver" in window) {
        var inviteObs = new window.IntersectionObserver(
          function (entrees) {
            for (var k = 0; k < entrees.length; k++) {
              var e = entrees[k];
              if (e.isIntersecting || e.boundingClientRect.top < 0) {
                inviteObs.disconnect();
                inviteMontrer();
              }
            }
          },
          { rootMargin: "0px 0px -25% 0px" }
        );
        inviteObs.observe(inviteMoment);
      } else {
        var inviteMinuteur = 0;
        var inviteSeuil = function () {
          if (window.scrollY > window.innerHeight) {
            window.removeEventListener("scroll", inviteSeuil);
            window.clearTimeout(inviteMinuteur);
            inviteMontrer();
          }
        };
        window.addEventListener("scroll", inviteSeuil, { passive: true });
        inviteMinuteur = window.setTimeout(function () {
          var course = doc.documentElement.scrollHeight - window.innerHeight;
          if (course < window.innerHeight) {
            window.removeEventListener("scroll", inviteSeuil);
            inviteMontrer();
          }
        }, 12000);
        inviteSeuil();
      }
    }
  }
})();
