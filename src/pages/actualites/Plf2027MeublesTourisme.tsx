import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import KeyTakeaways from '../../components/ui/KeyTakeaways';
import ArticleSources from '../../components/ui/ArticleSources';
import ArticleLayout from '../../components/ui/ArticleLayout';
import ArticleSectionHeading from '../../components/ui/ArticleSectionHeading';
import ResponsiveComparisonTable from '../../components/ui/ResponsiveComparisonTable';
import type { ArticleTableOfContentsItem } from '../../components/ui/ArticleTableOfContents';
import { getActualiteArticleByHref, getRelatedArticles } from '../../content/actualitesArticles';
import { getArticleAuthor } from '../../content/articleAuthors';

const PLF_DOSSIER_URL = 'https://www.assemblee-nationale.fr/dyn/17/dossiers/PLF_2027';
const PLF_TEXTE_49_3_URL =
  'https://www.assemblee-nationale.fr/dyn/17/textes/l17b3609-n1_rapport-fond';
const AMENDEMENT_1834_URL = 'https://www.assemblee-nationale.fr/dyn/17/amendements/3609/AN/1834';
const COMPTE_RENDU_14_DECEMBRE_URL =
  'https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2026-2027/premiere-seance-du-lundi-14-decembre-2026';
const PLF_TEXTE_SENAT_URL = 'https://www.senat.fr/leg/tas26-040.html';
const PLF_REJET_4_NOVEMBRE_URL =
  'https://www.assemblee-nationale.fr/dyn/17/textes/l17t0362_texte-adopte-seance';
const PLF_TEXTE_INITIAL_URL =
  'https://www.assemblee-nationale.fr/dyn/17/textes/l17b3210_projet-loi';
const AMENDEMENT_I540_URL = 'https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/540';
const ARTICLE_50_0_URL = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042159220/';
const ARTICLE_39_C_URL =
  'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029355753/2026-01-29';
const MICRO_BIC_2026_URL =
  'https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/location-meublee-de-tourisme-quelles-sont-les-regles-respecter-pour-sa-residence';
const MICRO_BIC_ARTICLE_HREF = '/actualites/micro-bic-2026-meuble-classe-vs-non-classe';
const AVANTAGES_CLASSEMENT_HREF = '/les-avantages-du-classement';

const officialSources = [
  {
    id: 'assemblee-nationale-texte-49-3-plf-2027-1',
    organization: 'Assemblée nationale',
    title:
      'PLF 2027, texte sur lequel le Gouvernement a engagé sa responsabilité, articles 7 et 33',
    url: PLF_TEXTE_49_3_URL,
    detail:
      'Version analysée : texte de nouvelle lecture mis en ligne le 15 décembre 2026. L’article 7 contient les règles sur l’amortissement des locations meublées non professionnelles. L’article 33, sur l’entrée en vigueur des mesures fiscales, y est repris sans changement (« Conforme »).',
  },
  {
    id: 'assemblee-nationale-amendement-1834-plf-2027-2',
    organization: 'Assemblée nationale',
    title: 'Amendement n° 1834 du Gouvernement à l’article 7 du PLF 2027',
    url: AMENDEMENT_1834_URL,
    detail:
      'Déposé le 11 décembre 2026 et retenu dans le texte du 49.3. Il supprime l’exception votée par le Sénat pour les locations débutées au plus tard le 1er octobre 2026.',
  },
  {
    id: 'assemblee-nationale-dossier-plf-2027-3',
    organization: 'Assemblée nationale',
    title: 'Projet de loi de finances pour 2027 : dossier législatif',
    url: PLF_DOSSIER_URL,
  },
  {
    id: 'assemblee-nationale-compte-rendu-14-decembre-2026-4',
    organization: 'Assemblée nationale',
    title: 'Compte rendu de la première séance du lundi 14 décembre 2026',
    url: COMPTE_RENDU_14_DECEMBRE_URL,
    detail:
      'Rejet des deux motions de censure (125 et 166 voix pour, 288 requises) et engagement de la responsabilité du Gouvernement sur la seconde partie du budget.',
  },
  {
    id: 'senat-texte-40-plf-2027-5',
    organization: 'Sénat',
    title: 'Projet de loi de finances pour 2027, texte n° 40 adopté le 9 décembre 2026',
    url: PLF_TEXTE_SENAT_URL,
    detail:
      'Contient le texte intégral de l’article 33 : entrée en vigueur au 31 décembre 2026 pour les impôts liés à l’achèvement de l’année civile ou à la clôture de l’exercice comptable.',
  },
  {
    id: 'assemblee-nationale-rejet-plf-2027-6',
    organization: 'Assemblée nationale',
    title: 'Projet de loi de finances pour 2027 rejeté le 4 novembre 2026, T.A. n° 362',
    url: PLF_REJET_4_NOVEMBRE_URL,
  },
  {
    id: 'assemblee-nationale-texte-initial-plf-2027-7',
    organization: 'Assemblée nationale',
    title: 'Projet de loi de finances pour 2027 n° 3210, texte initial du Gouvernement',
    url: PLF_TEXTE_INITIAL_URL,
  },
  {
    id: 'assemblee-nationale-amendement-i-540-plf-2027-8',
    organization: 'Assemblée nationale',
    title: 'Amendement n° I-540 après l’article 7 du PLF 2027',
    url: AMENDEMENT_I540_URL,
    detail:
      'Abattement de 71 % pour les meublés de tourisme classés, adopté en séance publique le 30 octobre 2026. La mesure n’a pas survécu au rejet du budget en première lecture.',
  },
  {
    id: 'legifrance-article-39-c-cgi-9',
    organization: 'Légifrance',
    title: 'Article 39 C du Code général des impôts (version en vigueur)',
    url: ARTICLE_39_C_URL,
  },
  {
    id: 'legifrance-article-50-0-cgi-10',
    organization: 'Légifrance',
    title:
      'Article 50-0 du Code général des impôts (version en vigueur depuis le 1er juillet 2026)',
    url: ARTICLE_50_0_URL,
  },
  {
    id: 'economie-gouv-fr-micro-bic-meubles-tourisme-11',
    organization: 'economie.gouv.fr',
    title: 'Location meublée de tourisme : règles fiscales et seuils micro-BIC',
    url: MICRO_BIC_2026_URL,
  },
];

const tableOfContents: readonly ArticleTableOfContentsItem[] = [
  {
    id: 'amortissement-lmnp-un-plafond-meme-pour-les-loueurs-deja-en-activite',
    label: 'Amortissement LMNP : un plafond, même pour les loueurs déjà en activité',
  },
  {
    id: 'micro-bic-les-71-pour-les-meubles-classes-n-ont-pas-ete-retenus',
    label: 'Micro-BIC : les 71 % pour les meublés classés n’ont pas été retenus',
  },
  {
    id: 'ou-en-est-le-plf-2027',
    label: 'Où en est le PLF 2027 ?',
  },
];

const keyTakeawaysBlock = (
  <KeyTakeaways
    variant="bullets"
    items={[
      {
        id: 'plf2027meublestourisme-takeaway-1',
        content: (
          <>
            <strong>LMNP au régime réel :</strong> l’amortissement d’un meublé de tourisme serait
            limité à 1,5 % par an, avec un maximum de 5 000 € par foyer fiscal. Pour les autres
            locations meublées, la limite serait de 2,5 % et 10 000 €.
          </>
        ),
      },
      {
        id: 'plf2027meublestourisme-takeaway-2',
        content: (
          <>
            <strong>Les loueurs déjà en activité seraient concernés.</strong> Le Sénat avait prévu
            de les protéger, mais cette exception a été supprimée.
          </>
        ),
      },
      {
        id: 'plf2027meublestourisme-takeaway-3',
        content: (
          <>
            <strong>Fin du report :</strong> l’amortissement non déduit à partir de 2027 serait
            perdu, au lieu d’être reporté sur les années suivantes.
          </>
        ),
      },
      {
        id: 'plf2027meublestourisme-takeaway-4',
        content: (
          <>
            <strong>Micro-BIC :</strong> les 71 % ne sont pas retenus. Pour les revenus 2026, un
            meublé classé garde 50 % d’abattement jusqu’à 83 600 € de recettes, contre 30 % jusqu’à
            15 000 € pour un non classé.
          </>
        ),
      },
      {
        id: 'plf2027meublestourisme-takeaway-5',
        content: (
          <>
            <strong>Le budget n’est pas encore adopté définitivement.</strong> Les règles actuelles
            continuent de s’appliquer.
          </>
        ),
      },
    ]}
  />
);

const articleSources = <ArticleSources sources={officialSources} />;

const article = getActualiteArticleByHref('/actualites/plf-2027-meubles-tourisme');

export default function ArticlePlf2027MeublesTourisme() {
  return (
    <ArticleLayout
      article={article}
      tableOfContents={tableOfContents}
      lede={
        <p className="text-xl leading-comfortable text-muted mb-6">
          Le budget 2027 se précise, et il n’est pas favorable aux loueurs au régime réel. Dans le
          texte issu du 49.3, l’amortissement des loueurs en meublé non professionnels (LMNP) serait
          plafonné, y compris pour ceux qui louent déjà. L’abattement de 71 % voté fin octobre pour
          les meublés classés n’a pas été retenu : le micro-BIC resterait à 50 %. Rien n’est encore
          définitif : tant que la loi de finances n’est pas promulguée, les règles actuelles
          s’appliquent.
        </p>
      }
      keyTakeaways={keyTakeawaysBlock}
      footerCta={
        <div className="article-cta-panel mb-12 mt-12 p-8">
          <h2 className="text-h4 mb-3">Vous êtes au micro-BIC ?</h2>
          <p className="text-muted leading-comfortable mb-6">
            Pour vos revenus 2026, le classement change déjà nettement votre imposition. Notre
            décryptage détaille les seuils et abattements qui s’appliquent aujourd’hui, en attendant
            le vote définitif du budget.
          </p>
          <Button href={MICRO_BIC_ARTICLE_HREF} variant="primary">
            Lire notre décryptage du micro-BIC 2026
          </Button>
        </div>
      }
      sources={articleSources}
      relatedArticles={getRelatedArticles(article)}
      author={getArticleAuthor(article.authorId)}
    >
      <ArticleSectionHeading id="amortissement-lmnp-un-plafond-meme-pour-les-loueurs-deja-en-activite">
        Amortissement LMNP : un plafond, même pour les loueurs déjà en activité
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        Au régime réel, un loueur en meublé non professionnel ne paie pas l’impôt sur ses loyers
        bruts. Il déduit ses charges réelles (intérêts d’emprunt, assurance, taxe foncière, frais de
        gestion…) et l’amortissement du logement : chaque année, une partie de sa valeur, hors
        terrain, est passée en charge.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Aujourd’hui, cet amortissement ne peut pas créer de déficit, mais la part non déduite est
        reportée sur les années suivantes, sans limite de durée. C’est ce que prévoit l’
        <a
          href={ARTICLE_39_C_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          article 39 C du Code général des impôts
        </a>
        . Le texte du Gouvernement, modifié par l’
        <a
          href={AMENDEMENT_1834_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          amendement n° 1834
        </a>
        , changerait ces deux règles.
      </p>

      <ResponsiveComparisonTable
        appearance="editorial"
        className="mb-6"
        caption="Amortissement des LMNP au régime réel : ce que prévoit le texte du 49.3 de décembre 2026"
        primaryColumnKey="regle"
        columns={[
          { key: 'regle', label: 'Règle prévue', align: 'center', widthClassName: 'w-1/3' },
          {
            key: 'meubleTourisme',
            label: 'Meublé de tourisme',
            align: 'center',
            widthClassName: 'w-1/3',
          },
          {
            key: 'autreLocation',
            label: 'Autre location meublée',
            align: 'center',
            widthClassName: 'w-1/3',
          },
        ]}
        rows={[
          {
            key: 'taux',
            cells: {
              regle: 'Taux annuel maximal',
              meubleTourisme: <span className="font-semibold text-copper">1,5 %</span>,
              autreLocation: '2,5 %',
            },
          },
          {
            key: 'plafond',
            cells: {
              regle: 'Plafond annuel par foyer fiscal',
              meubleTourisme: <span className="font-semibold text-copper">5 000 €</span>,
              autreLocation: '10 000 €',
            },
          },
          {
            key: 'stock-avant-2027',
            cells: {
              regle: 'Amortissements non déduits avant 2027',
              meubleTourisme:
                'Utilisables jusqu’au 31 décembre 2036, dans la limite de la moitié du résultat imposable',
              autreLocation: 'Utilisables jusqu’au 31 décembre 2036',
            },
          },
          {
            key: 'report-apres-2027',
            cells: {
              regle: 'Amortissements non déduits à partir de 2027',
              meubleTourisme: 'Perdus, sans report',
              autreLocation: 'Perdus, sans report',
            },
          },
        ]}
        desktopWrapperClassName="hidden md:block"
        headerCellClassName="p-3 font-semibold break-words"
        mobileContainerClassName="md:hidden space-y-3"
        mobileTitleClassName="text-sm font-semibold text-ink mb-3"
        mobileLabelClassName="text-xs font-medium text-muted"
      />

      <p className="text-muted leading-comfortable mb-4">
        Si vous louez les deux types de biens, le total déductible serait limité à 10 000 € par an.
        Le classement en étoiles ne change rien à ces limites : elles s’appliquent de la même façon
        aux meublés classés et non classés. Seules certaines résidences spécialisées y échappent,
        par exemple pour étudiants ou personnes âgées.
      </p>
      <div className="article-callout-muted mb-6 p-5">
        <p className="text-muted leading-comfortable">
          <strong className="text-ink">Exemple.</strong> Votre meublé de tourisme vaut 200 000 €
          hors terrain et vous l’amortissez de 5 000 € par an. Avec un taux limité à 1,5 %, vous ne
          pourriez plus déduire que 3 000 €. Les 2 000 € restants ne seraient ni déduits, ni
          reportés.
        </p>
      </div>

      <h3 className="mt-8 mb-3">Les loueurs déjà en activité ne seraient plus protégés</h3>
      <p className="text-muted leading-comfortable mb-4">
        Le Sénat avait exclu de la réforme les locations commencées au plus tard le 1er octobre
        2026, tant que le propriétaire restait le même. Le Gouvernement a supprimé cette exception
        dans le texte du 49.3. Que vous louiez depuis dix ans ou depuis quelques mois, le plafond
        s’appliquerait donc de la même façon.
      </p>

      <h3 className="mt-8 mb-3">À partir de quand ?</h3>
      <p className="text-muted leading-comfortable mb-4">
        La fin du report viserait les exercices clos à compter du 1er janvier 2027. Le plafond
        annuel pourrait s’appliquer plus tôt, dès vos revenus 2026. L’article 7 ne lui fixe pas de
        date particulière. C’est donc la règle générale de l’
        <a
          href={PLF_TEXTE_SENAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          article 33 du projet
        </a>{' '}
        qui jouerait : une entrée en vigueur au 31 décembre 2026 pour les impôts calculés sur
        l’année civile ou à la clôture de l’exercice comptable.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        En l’état du texte, un exercice clos le 31 décembre 2026 pourrait donc déjà être concerné.
        Ce point reste à confirmer par la loi définitive et les précisions de l’administration
        fiscale.
      </p>
      <div className="article-callout-muted mb-6 p-5">
        <p className="text-muted leading-comfortable">
          <strong className="text-ink">Concrètement.</strong> Vous n’avez aucune démarche à faire
          pour l’instant. Si vous êtes au régime réel, repérez dans votre comptabilité le montant
          des amortissements non déduits à fin 2026 : c’est lui qui serait soumis à la limite de
          2036. Si vous êtes au micro-BIC, ce plafonnement ne vous concerne pas.
        </p>
      </div>

      <ArticleSectionHeading id="micro-bic-les-71-pour-les-meubles-classes-n-ont-pas-ete-retenus">
        Micro-BIC : les 71 % pour les meublés classés n’ont pas été retenus
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        Le 30 octobre 2026, les députés avaient voté{' '}
        <a
          href={AMENDEMENT_I540_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="article-inline-link"
        >
          un abattement de 71 % pour les meublés de tourisme classés
        </a>
        . Ce vote est tombé avec le rejet du budget en première lecture, le 4 novembre. La mesure ne
        figure ni dans le texte du Sénat, ni dans celui du 49.3. Les règles actuelles restent donc
        la référence.
      </p>

      <ResponsiveComparisonTable
        appearance="editorial"
        className="mb-6"
        caption="Micro-BIC des meublés de tourisme : règles applicables aux revenus 2026"
        primaryColumnKey="logement"
        columns={[
          { key: 'logement', label: 'Logement', align: 'center', widthClassName: 'w-1/3' },
          { key: 'abattement', label: 'Abattement', align: 'center', widthClassName: 'w-1/3' },
          {
            key: 'plafond',
            label: (
              <>
                Plafond de recettes
                <br />
                (revenus 2026)
              </>
            ),
            mobileLabel: 'Plafond de recettes (revenus 2026)',
            align: 'center',
            widthClassName: 'w-1/3',
          },
        ]}
        rows={[
          {
            key: 'classe',
            cells: {
              logement: 'Meublé de tourisme classé',
              abattement: <span className="font-semibold text-copper">50 %</span>,
              plafond: (
                <span className="font-semibold text-copper">
                  83 600 €<span className="sr-only"> pour les revenus 2026</span>
                </span>
              ),
            },
          },
          {
            key: 'non-classe',
            cells: {
              logement: 'Meublé de tourisme non classé',
              abattement: '30 %',
              plafond: '15 000 €',
            },
          },
        ]}
        desktopWrapperClassName="hidden md:block"
        headerCellClassName="p-3 font-semibold break-words"
        mobileContainerClassName="md:hidden space-y-3"
        mobileTitleClassName="text-sm font-semibold text-ink mb-3"
        mobileLabelClassName="text-xs font-medium text-muted"
      />

      <p className="text-muted leading-comfortable mb-4">
        Le classement garde donc un avantage fiscal net au micro-BIC. Pour 12 000 € de recettes,
        vous êtes imposé sur 6 000 € si votre meublé est classé, contre 8 400 € s’il ne l’est pas,
        avant application de votre taux d’imposition et des prélèvements sociaux.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Si l’amortissement est plafonné, l’écart entre le régime réel et le micro-BIC pourrait aussi
        se réduire pour certains propriétaires de meublés classés. La comparaison dépendra de vos
        charges et des règles définitives. En attendant, retrouvez{' '}
        <Link to={AVANTAGES_CLASSEMENT_HREF} className="article-inline-link">
          les avantages du classement de votre meublé
        </Link>{' '}
        et{' '}
        <Link to={MICRO_BIC_ARTICLE_HREF} className="article-inline-link">
          notre décryptage du micro-BIC 2026
        </Link>
        .
      </p>

      <ArticleSectionHeading id="ou-en-est-le-plf-2027">
        Où en est le PLF 2027 ?
      </ArticleSectionHeading>
      <p className="text-muted leading-comfortable mb-4">
        Au 15 décembre 2026, le projet de loi de finances est en nouvelle lecture à l’Assemblée
        nationale. Sa partie recettes, qui contient les mesures sur les locations meublées, est
        considérée comme adoptée depuis le rejet des motions de censure, le 14 décembre. Les motions
        déposées sur la seconde partie doivent être examinées le 16 décembre.
      </p>
      <p className="text-muted leading-comfortable mb-4">
        Si elles sont rejetées, le texte repartira au Sénat, puis l’Assemblée nationale aura le
        dernier mot. La loi pourra ensuite être soumise au Conseil constitutionnel avant sa
        promulgation. D’ici là, le texte peut encore évoluer.
      </p>

      <h3 className="mt-8 mb-3">Historique des étapes importantes</h3>
      <ol className="mb-6 space-y-4 text-muted">
        <li>
          <p className="font-semibold text-ink mb-1">
            <time dateTime="2026-10-01">1er octobre 2026</time> — Projet initial du Gouvernement
          </p>
          <p className="leading-comfortable">
            Il prévoit de plafonner l’amortissement des LMNP (1,5 % et 5 000 € pour un meublé de
            tourisme, 2,5 % et 7 000 € pour les autres) et de supprimer le report des amortissements
            non déduits.
          </p>
        </li>
        <li>
          <p className="font-semibold text-ink mb-1">
            <time dateTime="2026-10-30">30 octobre 2026</time> — Votes des députés
          </p>
          <p className="leading-comfortable">
            Ils adoptent un abattement de 71 % pour les meublés classés au micro-BIC et retirent le
            plafonnement de l’amortissement.
          </p>
        </li>
        <li>
          <p className="font-semibold text-ink mb-1">
            <time dateTime="2026-11-04">4 novembre 2026</time> — Rejet du budget en première lecture
          </p>
          <p className="leading-comfortable">
            Les votes du 30 octobre tombent. Le Sénat repart du projet initial du Gouvernement.
          </p>
        </li>
        <li>
          <p className="font-semibold text-ink mb-1">
            <time dateTime="2026-12-09">9 décembre 2026</time> — Vote du Sénat
          </p>
          <p className="leading-comfortable">
            Il garde le plafonnement, mais en exclut les locations commencées au plus tard le 1er
            octobre 2026. Le même jour, députés et sénateurs échouent à trouver un texte commun.
          </p>
        </li>
        <li>
          <p className="font-semibold text-ink mb-1">
            <time dateTime="2026-12-11">11 décembre 2026</time> — Recours au 49.3 sur la partie
            recettes
          </p>
          <p className="leading-comfortable">
            Le Gouvernement supprime la protection des loueurs déjà en activité et porte à 10 000 €
            le plafond des locations meublées non touristiques. Il écarte aussi la réforme des
            plus-values immobilières votée par le Sénat.
          </p>
        </li>
        <li>
          <p className="font-semibold text-ink mb-1">
            <time dateTime="2026-12-14">14 décembre 2026</time> — Rejet des deux motions de censure
          </p>
          <p className="leading-comfortable">
            La partie recettes est considérée comme adoptée. Le Gouvernement recourt de nouveau au
            49.3 pour la seconde partie.
          </p>
        </li>
      </ol>
    </ArticleLayout>
  );
}
