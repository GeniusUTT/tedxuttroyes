import { Cadre } from '../../_site/Cadre';
import { CONTACT } from '../../_site/liens';
import { Tete } from '../../_site/Tete';

const CONTACT_LIEN = <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

// noindex voulu : la page reste donc hors de sitemap.xml, où la Search
// Console la signalait « exclue par la balise noindex » (2026-10-15).

export default function MentionsLegales() {
  return (
    <Cadre>
      <Tete
        titre="Mentions légales | TEDxUTTroyes"
        description="Mentions légales du site tedxuttroyes.fr : éditeur, hébergeur, propriété intellectuelle et données personnelles."
        chemin="/mentions-legales/"
        robots="noindex, follow"
      />

      <div className="sec sec--head">
        <div className="inner">
          <p className="cote a a1">Le cadre</p>
          <div className="sec-body">
            <h1 className="page-title a a2">Mentions légales</h1>
          </div>
        </div>
      </div>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="inner">
          <p className="cote">Document</p>
          <div className="sec-body">
            <div className="prose" data-line-flank="">
              <h2>Éditeur du site</h2>
              <p>Le site tedxuttroyes.fr est édité par l'association <strong>Genius UTT</strong>, association étudiante de l'Université de Technologie de Troyes, 12 rue Marie Curie, 10300 Troyes. <strong>83064160100018</strong></p>
              <p>Directeur ou directrice de la publication : <strong>Baptiste HUSTAIX</strong></p>
              <p>Contact : {CONTACT_LIEN}</p>

              <h2>Hébergement</h2>
              <p>Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (vercel.com). Les pages sont servies depuis son réseau, au plus près du visiteur.</p>

              <h2>Propriété intellectuelle</h2>
              <p>TED et TEDx sont des marques de TED Conferences LLC. Cet événement TEDx indépendant est organisé sous licence de TED.</p>
              <p>Les contenus de ce site (textes, visuels, identité graphique) sont la propriété de leurs auteurs respectifs et ne peuvent être réutilisés sans autorisation.</p>

              <h2>Données personnelles et cookies</h2>
              <p>Le site ne dépose aucun cookie. Aucune bannière de consentement n'est donc nécessaire.</p>
              <p>Pour savoir quelles pages sont lues, le site utilise Vercel Web Analytics, l'outil de mesure d'audience de son hébergeur (Vercel Inc., États-Unis, adhérent au Data Privacy Framework). La mesure fonctionne sans cookie et sans rien écrire sur votre appareil : à chaque page vue, le script, servi depuis tedxuttroyes.fr, transmet l'adresse de la page, le site d'où vous venez, votre pays, ainsi que le type de navigateur, de système et d'appareil. Pour compter les visiteurs sans les identifier, Vercel calcule à partir de votre adresse IP et de votre navigateur une empreinte qu'il efface au bout de vingt-quatre heures ; l'adresse IP elle-même n'est pas conservée. Seules des statistiques agrégées sont consultées par l'équipe, sur le fondement de son intérêt légitime à connaître l'audience du site.</p>
              <p>Seule exception, sans rapport avec vos données : la page d'accueil s'ouvre sur une brève animation du logo de la dixième édition. Pour ne pas vous la rejouer à chaque passage, des indicateurs techniques sont écrits dans la mémoire de votre navigateur : le premier, dans la mémoire de session (<span lang="en">sessionStorage</span>), disparaît à la fermeture de l'onglet et évite de rejouer l'animation d'une page à l'autre ; le second, dans la mémoire locale (<span lang="en">localStorage</span>), retient seulement que vous avez déjà vu l'animation, pour vous en servir une version courte lors d'une prochaine visite. Un troisième indicateur, dans la même mémoire locale, retient de la même façon l'instant où le message d'accueil sur la ligne rouge vous a été présenté, pour ne pas vous le remontrer pendant vingt-quatre heures. Un quatrième, toujours dans la mémoire locale, retient l'instant où vous avez fermé l'invitation à suivre notre compte Instagram (ou suivi son lien), pour ne pas vous la reproposer pendant sept jours. Aucun des quatre ne quitte votre appareil et aucun ne contient d'information vous concernant.</p>
              <p>La page d'accueil affiche une carte interactive fournie par Mapbox (Mapbox Inc., États-Unis). Les données cartographiques ne sont chargées depuis les serveurs de Mapbox qu'au moment où la carte approche de l'écran ; Mapbox reçoit alors votre adresse IP et des données techniques liées à l'affichage de la carte. Sans JavaScript, un plan dessiné localement s'affiche à la place et aucune requête n'est envoyée.</p>
              <p>Les pages d'archives des speakers intègrent un lecteur vidéo YouTube en mode de confidentialité renforcée (youtube-nocookie.com, Google Ireland Ltd.). Le lecteur est chargé en différé : au moment où il s'affiche puis lors de la lecture, Google reçoit votre adresse IP et des données techniques. Tant que la vidéo n'est pas lue, aucun cookie n'est déposé.</p>
              <p>La billetterie est opérée par Billetweb, sur son propre site : Billetweb est responsable des traitements de données qu'il réalise. Les e-mails envoyés à l'adresse de contact ne sont utilisés que pour vous répondre.</p>

              <h2>Ancien espace connecté</h2>
              <p>Une partie du site, l'espace connecté, servait à l'équipe d'organisation, aux speakers et aux prestataires de l'événement à échanger les documents de préparation. Elle est désormais fermée, et avec elle le seul cookie que le site déposait.</p>
              <p>Pour toute question sur les données qui y avaient été déposées, ou pour exercer vos droits (accès, rectification, effacement, opposition, limitation), écrivez à {CONTACT_LIEN}. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).</p>
            </div>
          </div>
        </div>
      </section>
    </Cadre>
  );
}
