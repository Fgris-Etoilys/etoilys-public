import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import KeyTakeaways from '../../components/ui/KeyTakeaways';
import ArticleSources from '../../components/ui/ArticleSources';
import ArticleLayout from '../../components/ui/ArticleLayout';
import ArticleSectionHeading from '../../components/ui/ArticleSectionHeading';
import type { ArticleTableOfContentsItem } from '../../components/ui/ArticleTableOfContents';
import { getActualiteArticleByHref, getRelatedArticles } from '../../content/actualitesArticles';
import { getArticleAuthor } from '../../content/articleAuthors';

const tableOfContents: readonly ArticleTableOfContentsItem[] = [
  {
    id: 'la-reponse-courte-non-tout-le-monde-n-est-pas-limite-a-90-jours',
    label: "La réponse courte : non, tout le monde n'est pas limité à 90 jours",
  },
  { id: 'qui-est-concerne-par-cette-limite', label: 'Qui est concerné par cette limite ?' },
  {
    id: 'ce-que-la-commune-peut-faire-depuis-la-reforme',
    label: 'Ce que la commune peut faire depuis la réforme',
  },
  {
    id: 'le-piege-des-90-jours-il-y-a-en-realite-plusieurs-regles-differentes',
    label: 'Le piège des "90 jours" : il y a en réalité plusieurs règles différentes',
  },
  {
    id: 'depasser-le-plafond-dans-une-commune-qui-l-a-abaisse-qu-est-ce-que-cela-change',
    label: "Dépasser le plafond dans une commune qui l'a abaissé : qu'est-ce que cela change ?",
  },
  {
    id: 'sur-airbnb-que-se-passe-t-il-quand-le-plafond-est-atteint',
    label: 'Sur Airbnb, que se passe-t-il quand le plafond est atteint ?',
  },
  {
    id: 'le-classement-change-t-il-quelque-chose-a-cette-limite',
    label: 'Le classement change-t-il quelque chose à cette limite ?',
  },
  {
    id: 'ce-qu-un-proprietaire-doit-verifier-avant-de-louer',
    label: "Ce qu'un propriétaire doit vérifier avant de louer",
  },
  { id: 'conclusion', label: 'Conclusion' },
];

const keyTakeawaysBlock = (
  <KeyTakeaways
    variant="comparison"
    caption="Règles de durée à distinguer pour une résidence principale louée en meublé de tourisme"
    columns={[
      {
        key: 'regle',
        label: 'Règle',
        mobileLabel: 'Règle',
        widthClassName: 'w-1/3',
      },
      {
        key: 'portee',
        label: 'Portée',
        mobileLabel: 'Portée',
        widthClassName: 'w-1/3',
      },
      {
        key: 'signification',
        label: 'Ce que cela signifie',
        mobileLabel: 'Ce que cela signifie',
        widthClassName: 'w-1/3',
      },
    ]}
    rows={[
      {
        key: '120-jours',
        cells: {
          regle: <span className="font-semibold text-copper">120 jours / an</span>,
          portee: 'Règle nationale',
          signification:
            'Plafond de base pour toute résidence principale louée en meublé de tourisme',
        },
      },
      {
        key: '90-119-jours',
        cells: {
          regle: <span className="font-semibold text-ink">90 à 119 jours / an</span>,
          portee: 'Règle locale (si délibération)',
          signification: 'La commune peut abaisser le plafond annuel par délibération motivée',
        },
      },
      {
        key: '90-jours-consecutifs',
        cells: {
          regle: <span className="font-semibold text-ink">90 jours consécutifs</span>,
          portee: 'Autre règle (différente)',
          signification:
            "Durée maximale d'une même location à un même client : ne se confond pas avec le plafond annuel",
        },
      },
    ]}
    items={[
      {
        id: 'residence-principale-limite-concerne',
        content: (
          <>
            Cette limite concerne les <strong>résidences principales</strong>, pas les résidences
            secondaires (qui obéissent à un cadre différent et souvent plus contraignant).
          </>
        ),
      },
      {
        id: 'residence-principale-classement-plafond',
        content: (
          <>
            Le <strong>classement</strong> du meublé ne permet pas de dépasser ce plafond : un
            meublé classé reste soumis aux mêmes limites de durée.
          </>
        ),
      },
      {
        id: 'residence-principale-airbnb-calendrier',
        content: (
          <>
            Sur <strong>Airbnb</strong>, le calendrier peut se fermer automatiquement une fois le
            plafond atteint, mais la limite vaut pour l'ensemble des canaux de location.
          </>
        ),
      },
    ]}
  />
);

const articleSources = (
  <ArticleSources
    sources={[
      {
        id: 'legifrance-article-l-324-1-1-du-code-du-tourisme-1',
        organization: 'Légifrance',
        title: 'article L. 324-1-1 du code du tourisme',
        url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050623378/2026-05-20',
      },
      {
        id: 'service-public-mettre-en-location-sa-residence-principale-en-faire-un-meuble-de-2',
        organization: 'Service-Public',
        title: 'Mettre en location sa résidence principale (en faire un meublé de tourisme)',
        url: 'https://www.service-public.fr/particuliers/vosdroits/F33175',
      },
      {
        id: 'vie-publique-fr-loi-du-19-novembre-2024-visant-a-renforcer-les-outils-de-regulat-3',
        organization: 'Vie-publique.fr',
        title:
          "Loi du 19 novembre 2024 visant à renforcer les outils de régulation des meublés de tourisme à l'échelle locale",
        url: 'https://www.vie-publique.fr/loi/292100-loi-du-19-novembre-2024-airbnb-desequilibres-du-marche-locatif-le-meur',
      },
      {
        id: 'ministere-de-la-transition-ecologique-guide-pratique-2025-de-la-reglementation-des-meubles-de-tourisme-4',
        organization: 'Ministère de la Transition écologique',
        title: 'Guide pratique 2025 de la réglementation des meublés de tourisme',
        url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/25113_GuidePratique2025MeubleTourisme.pdf',
      },
      {
        id: 'ministere-de-la-transition-ecologique-faq-sur-l-application-dans-le-temps-de-la-preuve-de-l-usage-a-la-5',
        organization: 'Ministère de la Transition écologique',
        title:
          "FAQ sur l'application dans le temps de la preuve de l'usage à la suite de la loi du 19 novembre 2024",
        url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/FAQ%20sur%20l%27application%20dans%20le%20temps%20de%20la%20preuve%20de%20l%27usage%20%C3%A0%20la%20suite%20de%20la%20loi%20n%C2%B0%202024-1039%20du%2019%20novembre%202024_0.pdf',
      },
      {
        id: 'economie-gouv-fr-location-meublee-de-tourisme-quelles-sont-les-regles-a-respecter-6',
        organization: 'economie.gouv.fr',
        title:
          'Location meublée de tourisme : quelles sont les règles à respecter pour sa résidence principale ?',
        url: 'https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/location-meublee-de-tourisme-quelles-sont-les-regles-respecter-pour-sa-residence',
      },
      {
        id: 'entreprises-gouv-fr-les-meubles-de-tourisme-7',
        organization: 'entreprises.gouv.fr',
        title: 'Les meublés de tourisme',
        url: 'https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/les-meubles-de-tourisme',
      },
      {
        id: 'direction-generale-des-entreprises-api-meubles-guichet-unique-de-centralisation-des-donnees-d-activ-8',
        organization: 'Direction générale des Entreprises',
        title:
          "API Meublés, guichet unique de centralisation des données d'activité des intermédiaires de meublés de tourisme—publié le 5 mars 2026, mis à jour le 26 novembre 2026",
        url: 'https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/lapi-meubles-guichet-unique-de-centralisation',
      },
      {
        id: 'ville-de-paris-location-limitee-a-90-jours-9',
        organization: 'Ville de Paris',
        title: 'Location limitée à 90 jours : Paris serre la vis sur les meublés touristiques',
        url: 'https://www.paris.fr/pages/location-limitee-a-90-jours-paris-serre-la-vis-sur-les-meubles-touristiques-29653',
      },
      {
        id: 'airbnb-reglementation-france-10',
        organization: 'Airbnb',
        title: 'Centre d’aide : réglementation applicable aux hôtes en France',
        url: 'https://www.airbnb.com/e/reglementation',
      },
    ]}
  />
);

const article = getActualiteArticleByHref(
  '/actualites/airbnb-residence-principale-limite-90-jours'
);

export default function ArticleResidencePrincipale90Jours() {
  return (
    <ArticleLayout
      article={article}
      tableOfContents={tableOfContents}
      lede={
        <>
          {/* Chapô */}
          <p className="text-xl leading-comfortable text-muted mb-10">
            Non, la limite des <strong>90 jours</strong> ne s'applique pas automatiquement à toutes
            les résidences principales partout en France. La règle de base reste{' '}
            <strong>120 jours par an</strong>, mais une commune peut décider d'abaisser ce plafond,
            dans certaines conditions, jusqu'à <strong>90 jours</strong>. L'enjeu pour vous est
            simple : ne pas confondre la règle nationale, les décisions locales, et les autres
            limites qui existent en location saisonnière. Cette règle concerne par ailleurs tous les
            meublés de tourisme, pas seulement ceux loués via Airbnb — Abritel, Booking ou la
            location en direct sont également visés.
          </p>
        </>
      }
      keyTakeaways={keyTakeawaysBlock}
      footerCta={
        <>
          {/* CTA */}
          <div className="article-cta-panel mb-12 mt-12 p-8">
            <h2 className="text-h4 mb-3">
              Vous voulez savoir si votre logement peut être loué en meublé de tourisme et si le
              classement reste pertinent dans votre situation ?
            </h2>
            <p className="text-muted mb-6">
              Consultez notre page sur la procédure de classement, notre FAQ, ou faites directement
              une demande de classement avec Etoilys.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/procedure" variant="primary">
                Découvrir la procédure
              </Button>
              <Button href="/faq" variant="secondary">
                Consulter la FAQ
              </Button>
              <Button href="/demande-classement" variant="secondary">
                Faire une demande de classement
              </Button>
            </div>
          </div>
        </>
      }
      sources={articleSources}
      relatedArticles={getRelatedArticles(article)}
      author={getArticleAuthor(article.authorId)}
    >
      {/* Section 1 */}
      <ArticleSectionHeading id="la-reponse-courte-non-tout-le-monde-n-est-pas-limite-a-90-jours">
        La réponse courte : non, tout le monde n'est pas limité à 90 jours
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        C'est probablement la confusion la plus fréquente depuis la réforme de 2024.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Beaucoup de propriétaires ont retenu une formule simplifiée du type : "Airbnb, c'est
        désormais 90 jours maximum en résidence principale." En réalité, cette formule est
        incomplète.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        La règle nationale de base reste la suivante : lorsqu'un logement constitue la{' '}
        <strong>résidence principale</strong> du loueur, il peut être loué comme meublé de tourisme
        dans la limite de <strong>120 jours par année civile</strong>, sauf obligation
        professionnelle, raison de santé ou cas de force majeure. C'est ce que prévoit l'
        <a
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050623378/2026-05-20"
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          article L. 324-1-1 du code du tourisme
        </a>
        .
      </p>
      <p className="text-muted leading-comfortable mb-4">
        La nouveauté depuis la{' '}
        <a
          href="https://www.vie-publique.fr/loi/292100-loi-du-19-novembre-2024-airbnb-desequilibres-du-marche-locatif-le-meur"
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          loi du 19 novembre 2024
        </a>
        , c'est que la <strong>commune</strong> peut désormais décider, par une{' '}
        <strong>délibération motivée</strong>, d'abaisser cette limite. Le plafond local peut alors
        être fixé dans une fourchette allant de <strong>90 à 119 jours</strong>.
      </p>
      <p className="text-muted leading-comfortable mb-4">Le bon message est donc simple :</p>
      <ul className="space-y-2 mb-6 text-muted">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            <strong>120 jours</strong> reste la règle générale ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            <strong>90 jours</strong> n'est pas automatique ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            il faut <strong>vérifier la règle locale</strong> de la commune où se situe le bien.
          </span>
        </li>
      </ul>

      {/* Section 2 */}
      <ArticleSectionHeading id="qui-est-concerne-par-cette-limite">
        Qui est concerné par cette limite ?
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        Cette limite concerne les logements qui sont{' '}
        <strong>vraiment la résidence principale</strong> du loueur. La résidence principale est
        définie comme le logement occupé <strong>au moins huit mois par an</strong>, sauf obligation
        professionnelle, raison de santé ou cas de force majeure.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Concrètement, cela vise surtout le propriétaire — ou parfois le locataire avec accord écrit
        du bailleur — qui loue ponctuellement son logement pendant des vacances, quelques week-ends
        ou certaines périodes de l'année via Airbnb, Abritel, Booking ou un autre canal.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        En revanche, il faut bien distinguer ce cas de la <strong>résidence secondaire</strong>. Une
        résidence secondaire n'entre pas dans ce régime "résidence principale louée ponctuellement".
        Elle peut être soumise à des règles beaucoup plus contraignantes, notamment en matière de{' '}
        <strong>déclaration</strong>, de <strong>numéro d'enregistrement</strong> ou de{' '}
        <strong>changement d'usage</strong> selon la commune. Le plafond de 120 jours, ou le plafond
        abaissé par la commune, est prévu pour le meublé déclaré comme résidence principale : il ne
        se transpose pas tel quel à une résidence secondaire.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Autrement dit, la question "suis-je concerné par la limite des 90 jours ?" doit d'abord être
        reformulée ainsi :
      </p>
      <blockquote className="article-quote italic">
        Mon logement est-il réellement ma résidence principale, et ma commune a-t-elle abaissé le
        plafond ?
      </blockquote>
      <p className="text-muted leading-comfortable mb-4">
        Pour en savoir plus sur ce que le classement peut apporter à votre situation, consultez
        notre page{' '}
        <Link to="/les-avantages-du-classement" className="article-inline-link">
          pourquoi faire classer son meublé de tourisme
        </Link>
        .
      </p>

      {/* Section 3 */}
      <ArticleSectionHeading id="ce-que-la-commune-peut-faire-depuis-la-reforme">
        Ce que la commune peut faire depuis la réforme
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        La{' '}
        <a
          href="https://www.vie-publique.fr/loi/292100-loi-du-19-novembre-2024-airbnb-desequilibres-du-marche-locatif-le-meur"
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          loi du 19 novembre 2024
        </a>{' '}
        a renforcé les outils de régulation locale des meublés de tourisme. Parmi ces outils figure
        la possibilité, pour la commune, d'abaisser la durée maximale de location d'une résidence
        principale comme meublé de tourisme.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Ce point mérite une explication claire :
      </p>
      <ul className="space-y-2 mb-6 text-muted">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            la commune ne remplace pas la règle nationale par une règle uniforme de 90 jours partout
            ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            elle peut <strong>choisir</strong> de fixer un plafond inférieur à 120 jours ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            cette décision doit être prise par <strong>délibération motivée</strong> ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            le plafond local ne peut pas descendre en dessous de <strong>90 jours</strong>.
          </span>
        </li>
      </ul>
      <p className="text-muted leading-comfortable mb-4">
        En pratique, il ne faut pas partir du principe que la règle locale existe forcément, ni
        qu'elle est identique d'une commune à l'autre. Le bon réflexe est de vérifier :
      </p>
      <ul className="space-y-2 mb-6 text-muted">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>si la commune a adopté une délibération en ce sens ;</span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>à partir de quelle date elle s'applique ;</span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            et quelles autres démarches locales s'ajoutent, notamment en matière d'enregistrement.
          </span>
        </li>
      </ul>
      <blockquote className="article-quote italic">
        Cette règle dépend de la commune concernée. Le plafond de 90 jours n'est donc pas une règle
        automatique applicable partout : il faut vérifier la délibération locale et la
        réglementation en vigueur dans la commune du logement.
      </blockquote>

      <h3 className="mt-8 mb-3">L'exemple de Paris : 90 jours par an depuis le 1er janvier 2025</h3>
      <p className="text-muted leading-comfortable mb-4">
        Paris illustre ce mécanisme. La{' '}
        <a
          href="https://www.paris.fr/pages/location-limitee-a-90-jours-paris-serre-la-vis-sur-les-meubles-touristiques-29653"
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          Ville de Paris
        </a>{' '}
        indique qu'à partir du <strong>1er janvier 2025</strong>, la location d'une résidence
        principale en meublé touristique y est limitée à <strong>90 jours par an</strong>, au lieu
        de 120 auparavant.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Ce cas ne vaut que pour Paris. Ailleurs, le plafond dépend de la délibération de la commune
        et, à défaut, il reste de 120 jours.
      </p>

      {/* Section 4 */}
      <ArticleSectionHeading id="le-piege-des-90-jours-il-y-a-en-realite-plusieurs-regles-differentes">
        Le piège des "90 jours" : il y a en réalité plusieurs règles différentes
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        C'est la partie la plus importante. Quand vous lisez "90 jours", cela peut désigner au moins{' '}
        <strong>trois choses différentes</strong>.
      </p>

      <div className="space-y-6 mb-8">
        {(
          [
            {
              num: '1',
              title: 'Les 120 jours par an pour la résidence principale',
              desc: "C'est la règle nationale de base pour un logement déclaré comme résidence principale. Elle s'applique par défaut, sauf délibération locale contraire.",
            },
            {
              num: '2',
              title: 'Les 90 à 119 jours si la commune a abaissé le plafond',
              desc: "C'est une règle locale, prise par délibération motivée, qui peut réduire le nombre de jours autorisés dans la commune. Elle ne s'applique que si la commune a effectivement pris cette délibération.",
            },
            {
              num: '3',
              title: 'Les 90 jours consécutifs maximum à un même client',
              desc: "C'est encore autre chose. La location saisonnière elle-même ne doit pas excéder 90 jours consécutifs à un même client. Cette règle ne se confond pas avec le plafond annuel applicable à la résidence principale.",
            },
          ] as { num: string; title: string; desc: string }[]
        ).map(({ num, title, desc }) => (
          <div key={num} className="flex gap-4">
            <div className="article-step-marker">{num}</div>
            <div>
              <h3 className="font-semibold text-ink mb-1 text-base leading-snug">{title}</h3>
              <p className="text-muted leading-comfortable">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-muted leading-comfortable mb-4">
        Cette confusion conduit à des erreurs fréquentes :
      </p>
      <ul className="space-y-2 mb-6 text-muted">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            croire qu'une location de 20 nuits par an est interdite parce qu'on a vu "90 jours"
            quelque part ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            croire à l'inverse qu'on peut louer 150 jours au total tant qu'aucun séjour ne dépasse
            90 jours ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            ou croire qu'une commune passée à 90 jours fait automatiquement perdre au logement son
            statut de résidence principale dès le 91e jour.
          </span>
        </li>
      </ul>
      <p className="text-muted leading-comfortable mb-4">
        Ce ne sont pas les bonnes lectures. Chaque règle a sa logique propre et son champ
        d'application.
      </p>

      {/* Section 5 */}
      <ArticleSectionHeading id="depasser-le-plafond-dans-une-commune-qui-l-a-abaisse-qu-est-ce-que-cela-change">
        Dépasser le plafond dans une commune qui l'a abaissé : qu'est-ce que cela change ?
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        Lorsqu'une commune a abaissé le plafond, un logement loué au-delà du nombre de jours
        autorisé peut exposer le loueur à une <strong>sanction</strong>. Le code du tourisme prévoit
        une <strong>amende civile pouvant aller jusqu'à 15 000 €</strong> en cas de non-respect de
        cette obligation.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        En revanche, dépasser 90 ou 100 jours dans une commune ayant abaissé le plafond ne
        transforme pas automatiquement le logement en résidence secondaire. La définition de la
        résidence principale repose sur le fait d'occuper le logement{' '}
        <strong>au moins huit mois par an</strong> — c'est ce critère qui détermine la qualification
        du logement, pas le seul dépassement du plafond de location.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Dans son fonctionnement cible, le contrôle ne repose plus uniquement sur des demandes
        adressées séparément à chaque plateforme. L&apos;API Meublés doit permettre aux
        collectivités inscrites de rapprocher les jours loués par intermédiaire ;{' '}
        <Link
          to="/actualites/airbnb-booking-abritel-donnees-communes-api-meubles"
          className="article-inline-link"
        >
          notre article sur les données transmises par Airbnb, Booking et Abritel
        </Link>{' '}
        détaille ce fonctionnement et son calendrier.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        En pratique, il faut raisonner en deux temps :
      </p>
      <div className="space-y-4 mb-8">
        {(
          [
            {
              num: '1',
              title: 'Vérifier le plafond local autorisé',
              desc: 'Y a-t-il une délibération dans ma commune ? Quel est le nombre de jours maximum fixé localement ?',
            },
            {
              num: '2',
              title: "Ne pas oublier qu'au-delà d'un certain volume, d'autres questions se posent",
              desc: "Sur la qualification réelle du logement et les règles locales applicables, notamment en matière de changement d'usage.",
            },
          ] as { num: string; title: string; desc: string }[]
        ).map(({ num, title, desc }) => (
          <div key={num} className="flex gap-4">
            <div className="article-step-marker">{num}</div>
            <div>
              <h3 className="font-semibold text-ink mb-1 text-base leading-snug">{title}</h3>
              <p className="text-muted leading-comfortable">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Section Airbnb */}
      <ArticleSectionHeading id="sur-airbnb-que-se-passe-t-il-quand-le-plafond-est-atteint">
        Sur Airbnb, que se passe-t-il quand le plafond est atteint ?
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        Dans sa{' '}
        <a
          href="https://www.airbnb.com/e/reglementation"
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          page consacrée à la réglementation en France
        </a>
        , Airbnb explique que ce plafond vise les résidences principales louées en{' '}
        <strong>logement entier</strong> : 120 nuits par année civile par défaut, et jusqu'à 90
        nuits dans les communes qui l'ont abaissé.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Concrètement, la plateforme indique que :
      </p>
      <ul className="space-y-2 mb-6 text-muted">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            le <strong>calendrier des annonces concernées se ferme automatiquement</strong> une fois
            le plafond atteint, dans les communes où l'enregistrement des meublés de tourisme a été
            mis en place ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            la location d'une <strong>chambre</strong> dans sa résidence principale n'est pas
            concernée par ce plafond ;
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>
            une <strong>demande d'exemption</strong> peut être faite depuis les préférences de
            l'annonce, rubrique « Réglementations », notamment pour raison de santé, obligation
            professionnelle, force majeure ou location en bail mobilité.
          </span>
        </li>
      </ul>
      <p className="text-muted leading-comfortable mb-4">
        Ne vous fiez pas pour autant au seul compteur d'une plateforme. La limite légale porte sur
        le logement, pas sur un site de réservation : les nuits louées via Airbnb, Abritel, Booking
        ou en direct doivent donc être additionnées.
      </p>

      {/* Section 6 */}
      <ArticleSectionHeading id="le-classement-change-t-il-quelque-chose-a-cette-limite">
        Le classement change-t-il quelque chose à cette limite ?
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">Non.</p>
      <p className="text-muted leading-comfortable mb-4">
        Un meublé de tourisme <strong>classé</strong> peut tout à fait être une résidence
        principale. Mais s'il est loué ponctuellement comme meublé de tourisme, il reste soumis au
        même plafond de durée : <strong>120 jours</strong> dans le cadre général, ou le plafond
        localement abaissé si la commune a pris une délibération en ce sens.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Le classement ne sert donc pas à contourner les règles locales de durée.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        En revanche, le classement garde un intérêt réel sur d'autres points :
      </p>
      <ul className="space-y-2 mb-6 text-muted">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>fiscalité micro-BIC (abattement et plafond plus favorables) ;</span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>taxe de séjour ;</span>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-bold text-copper" aria-hidden="true">
            •
          </span>
          <span>lisibilité et positionnement de l'offre.</span>
        </li>
      </ul>
      <p className="text-muted leading-comfortable mb-4">
        Le classement reste utile, mais il ne remplace jamais le respect des règles locales sur la
        durée de location. Pour comprendre tous les avantages du classement,{' '}
        <Link to="/les-avantages-du-classement" className="article-inline-link">
          consultez notre page dédiée
        </Link>
        .
      </p>

      {/* Section 7 */}
      <ArticleSectionHeading id="ce-qu-un-proprietaire-doit-verifier-avant-de-louer">
        Ce qu'un propriétaire doit vérifier avant de louer
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-6">
        Avant de louer votre résidence principale en meublé de tourisme, voici ce qu'il faut
        vérifier au minimum :
      </p>

      <div className="space-y-4 mb-8">
        {(
          [
            {
              num: '1',
              title: 'Votre logement est-il bien votre résidence principale ?',
              desc: "Au sens juridique : logement occupé au moins huit mois par an. Si ce n'est pas le cas, vous relevez d'un autre régime.",
            },
            {
              num: '2',
              title: 'Le règlement de copropriété autorise-t-il ce type de location ?',
              desc: 'Certains règlements de copropriété contiennent des clauses qui peuvent restreindre ou interdire la location meublée de courte durée.',
            },
            {
              num: '3',
              title: "Quelle déclaration ou quel enregistrement s'applique depuis le 20 mai 2026 ?",
              desc: (
                <>
                  <p className="mb-3">
                    Depuis le 20 mai 2026, le Code du tourisme prévoit une déclaration soumise à
                    enregistrement via un téléservice national pour les meublés de tourisme. En
                    pratique, ce téléservice n'est pas encore ouvert : dans sa mise à jour du 26
                    novembre 2026, la DGE prévoit sa mise en service au premier trimestre 2027, avec
                    la prochaine version d'API Meublés. Jusque-là, vos obligations restent celles
                    prévues dans votre commune : si elle a mis en place une procédure
                    d'enregistrement, vous devez continuer à l'utiliser.
                  </p>
                  <p>
                    Avant de louer, vérifiez donc à la fois les consignes de votre commune et l'état
                    du déploiement du téléservice national. Cette démarche est distincte du plafond
                    de 120 jours ou du plafond local éventuellement abaissé.
                  </p>
                </>
              ),
            },
            {
              num: '4',
              title: 'La commune a-t-elle abaissé le plafond annuel en dessous de 120 jours ?',
              desc: 'Vérifiez si votre commune a adopté une délibération motivée abaissant le plafond entre 90 et 119 jours.',
            },
            {
              num: '5',
              title: 'Ne pas confondre plafond annuel et règle des 90 jours consécutifs',
              desc: "La limite de 90 jours consécutifs à un même client est une règle distincte qui s'applique indépendamment du plafond annuel.",
            },
          ] as { num: string; title: string; desc: ReactNode }[]
        ).map(({ num, title, desc }) => (
          <div key={num} className="flex gap-4">
            <div className="article-step-marker">{num}</div>
            <div>
              <h3 className="font-semibold text-ink mb-1 text-base leading-snug">{title}</h3>
              <div className="text-muted leading-comfortable">{desc}</div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-muted leading-comfortable mb-4">
        Des réponses aux questions les plus fréquentes sur le classement et les obligations
        associées sont disponibles dans notre{' '}
        <Link to="/faq" className="article-inline-link">
          FAQ
        </Link>
        .
      </p>

      {/* Conclusion */}
      <ArticleSectionHeading id="conclusion">Conclusion</ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        La limite des <strong>90 jours</strong> n'est pas une règle automatique qui s'applique
        partout à toutes les résidences principales. En pratique, il faut distinguer la règle
        générale des <strong>120 jours</strong>, la possibilité pour la <strong>commune</strong>{' '}
        d'abaisser ce plafond, et les autres règles qui gravitent autour de la location saisonnière.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        En matière de résidence principale, la vraie question n'est pas "Airbnb est-il limité à 90
        jours partout ?", mais plutôt :
      </p>
      <blockquote className="article-quote italic font-medium">
        Ma commune a-t-elle décidé d'abaisser le plafond, et est-ce que je respecte bien l'ensemble
        des règles applicables à mon logement ?
      </blockquote>
    </ArticleLayout>
  );
}
