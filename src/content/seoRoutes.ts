import type { ImageAssetKey } from './imageManifest';
import type { DescribedImageAssetKey } from './imageAltText';
import { DEFAULT_LOCALE, OG_LOCALES, type Locale } from '../i18n/locales';
import { isContentReadyForIndexing } from '../i18n/contentReadiness';
import {
  getAlternateLocaleLinks,
  getLocaleFromPath,
  getRouteIdFromPath,
} from '../i18n/routeHelpers';
import type { LocalizedRouteId } from '../i18n/localizedRoutes';
import {
  getLocalRegistryEntryByPath,
  getPublishedLocalSeoEntries,
  isLocalRegistryEntryPublished,
} from './local/registry';
import type { LocalRegistryEntry } from './local/types';

export interface SeoRouteConfig {
  title: string;
  description: string;
  lastModified?: string;
  robots?: string;
  breadcrumbLabel?: string;
  breadcrumbParentPaths?: string[];
  ogImageKey?: DescribedImageAssetKey;
  indexable?: boolean;
  prerender?: boolean;
  lcpImageKey?: ImageAssetKey;
  lcpImageSizes?: string;
  locale?: Locale;
  routeId?: LocalizedRouteId;
  includeCanonical?: boolean;
  includeStructuredData?: boolean;
  isNotFound?: boolean;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface SeoAlternateLink {
  hreflang: Locale | 'x-default';
  href: string;
}

export const SITE_URL = 'https://www.etoilys.fr';
export const SITE_NAME = 'Etoilys';

function normalizeSeoTitleBase(title: string): string {
  const suffixPatterns = [
    /\s*\|\s*Etoilys\s*$/i,
    /\s*-\s*Etoilys\s*$/i,
    /\s*-\s*Classement Meubles de Tourisme\s*$/i,
  ];

  let baseTitle = title.trim();
  let previousTitle = '';

  while (baseTitle && baseTitle !== previousTitle) {
    previousTitle = baseTitle;
    baseTitle = suffixPatterns.reduce(
      (currentTitle, suffixPattern) => currentTitle.replace(suffixPattern, '').trim(),
      baseTitle
    );
  }

  return baseTitle || SITE_NAME;
}

export function getSeoTitle(title: string): string {
  return `${normalizeSeoTitleBase(title)} | ${SITE_NAME}`;
}

const SIMULATION_DETAIL_SEO: SeoRouteConfig = {
  title: 'Ma simulation de classement',
  description: "Interface de simulation publique de classement d'un meublé de tourisme.",
  breadcrumbLabel: 'Ma simulation',
  robots: 'noindex,follow',
  indexable: false,
  prerender: false,
};

export function buildLocalSeoRoutes(
  entries?: LocalRegistryEntry[]
): Record<string, SeoRouteConfig> {
  const publishedLocalSeoEntries = getPublishedLocalSeoEntries(entries);

  return Object.fromEntries(
    publishedLocalSeoEntries.map((entry) => {
      const parentEntry =
        entry.kind !== 'department'
          ? publishedLocalSeoEntries.find((candidate) => candidate.id === entry.parentId)
          : undefined;

      return [
        entry.path,
        {
          lastModified: entry.seo.lastModified,
          title: entry.seo.title,
          description: entry.seo.description,
          breadcrumbLabel: entry.seo.breadcrumbLabel,
          breadcrumbParentPaths:
            entry.kind !== 'department' && parentEntry
              ? ['/zones-intervention', parentEntry.path]
              : ['/zones-intervention'],
          ogImageKey: entry.seo.ogImageKey,
          lcpImageKey: entry.seo.lcpImageKey,
          lcpImageSizes: entry.seo.lcpImageSizes,
        } satisfies SeoRouteConfig,
      ];
    })
  );
}

const LOCAL_SEO_ROUTES = buildLocalSeoRoutes();

export const SEO_ROUTES: Record<string, SeoRouteConfig> = {
  '/': {
    lastModified: '2026-09-07',
    title: 'Classement officiel de meublé de tourisme',
    description:
      "Etoilys réalise les visites officielles de classement des meublés de tourisme dans ses secteurs d'intervention. Organisme accrédité Cofrac.",
    ogImageKey: 'homeHero',
    lcpImageKey: 'homeHero',
    lcpImageSizes: '(min-width: 900px) 50vw, 100vw',
    locale: 'fr',
    routeId: 'home',
  },
  '/classement': {
    lastModified: '2026-09-07',
    title: 'Classement des meublés de tourisme : principe, avantages et procédure',
    description:
      'Comprendre le classement officiel des meublés de tourisme : étoiles, durée de validité, organisme accrédité, visite et critères à vérifier.',
    breadcrumbLabel: 'Classement',
    locale: 'fr',
    routeId: 'classement',
  },
  '/les-avantages-du-classement': {
    lastModified: '2026-11-09',
    title: 'Pourquoi faire classer son meublé de tourisme ?',
    description:
      'Fiscalité, taxe de séjour, visibilité, confiance des voyageurs : découvrez les avantages concrets du classement officiel d’un meublé de tourisme.',
    breadcrumbLabel: 'Avantages du classement',
    ogImageKey: 'pourquoiReferencement',
    locale: 'fr',
    routeId: 'avantages',
  },
  '/prerequis-au-classement': {
    lastModified: '2026-06-25',
    title: 'Prérequis au classement d’un meublé de tourisme',
    description:
      'Surface, équipements, état du logement, pièces comptabilisables : les points à vérifier avant de demander le classement de votre meublé.',
    breadcrumbLabel: 'Prérequis',
    locale: 'fr',
    routeId: 'prerequis',
  },
  '/procedure': {
    lastModified: '2026-06-25',
    title: 'Procédure de classement d’un meublé de tourisme',
    description:
      'Découvrez les étapes d’une demande de classement : prise de contact, visite, rapport, proposition de classement et validité 5 ans.',
    breadcrumbLabel: 'Procédure',
    locale: 'fr',
    routeId: 'procedure',
  },
  '/zones-intervention': {
    lastModified: '2026-09-18',
    title: 'Zones d’intervention pour le classement des meublés de tourisme',
    description:
      'Découvrez les secteurs actuellement couverts par Etoilys pour les visites de classement des meublés de tourisme.',
    breadcrumbLabel: 'Zones d’intervention',
  },
  ...LOCAL_SEO_ROUTES,
  '/simulateur': {
    lastModified: '2026-06-24',
    title: 'Simulateur de classement meublé de tourisme',
    description:
      'Estimez le classement possible de votre meublé de tourisme avant la visite officielle. Simulation gratuite à partir de la grille de classement.',
    breadcrumbLabel: 'Simulateur de classement',
    ogImageKey: 'simulateurClassement',
  },
  '/simulateur/:simulationId': SIMULATION_DETAIL_SEO,
  '/simulateur-taxe-sejour': {
    lastModified: '2026-06-24',
    title: 'Simulateur taxe de séjour : meublé classé ou non classé',
    description:
      'Comparez la taxe de séjour d’un meublé classé et non classé selon la commune, le prix de la nuitée, le nombre de voyageurs et les étoiles.',
    breadcrumbLabel: 'Simulateur taxe de séjour',
    ogImageKey: 'simulateurTaxeSejour',
    locale: 'fr',
    routeId: 'simulateurTaxeSejour',
  },
  '/simulateur-fiscal-classement': {
    lastModified: '2026-06-24',
    title: 'Simulateur fiscal meublé classé vs non classé 2026',
    description:
      'Comparez l’impact fiscal du classement en micro-BIC : seuils, abattements, base imposable et différence entre meublé classé et non classé.',
    breadcrumbLabel: 'Simulateur fiscal classement',
    ogImageKey: 'simulateurFiscalClassement',
    locale: 'fr',
    routeId: 'simulateurFiscalClassement',
  },
  '/faq': {
    lastModified: '2026-06-25',
    title: 'FAQ classement meublé de tourisme',
    description:
      'Réponses aux questions fréquentes sur le classement des meublés de tourisme : fiscalité, taxe de séjour, procédure, durée, obligations.',
    breadcrumbLabel: 'FAQ',
    locale: 'fr',
    routeId: 'faq',
  },
  '/actualites': {
    lastModified: '2026-10-04',
    title: 'Actualités meublés de tourisme : fiscalité, avantages, réglementation',
    description:
      'Actualités et guides pratiques sur les meublés de tourisme : classement officiel, fiscalité, réglementation, taxe de séjour, obligations locales et démarches propriétaires.',
    breadcrumbLabel: 'Actualités',
  },
  '/actualites/meubles-de-tourisme-ce-qui-change-vraiment-en-2025-2026': {
    title: 'Meublés de tourisme : ce qui change en 2025-2026',
    description:
      'Fiscalité, 90 jours, DPE, copropriété et enregistrement : points clés pour les propriétaires en 2025-2026.',
    breadcrumbLabel: 'Ce qui change en 2025-2026',
    ogImageKey: 'articleMeubles20252026',
  },
  '/actualites/micro-bic-2026-meuble-classe-vs-non-classe': {
    title: 'Micro-BIC 2026 : meublé classé vs non classé',
    description:
      'Seuils, abattements et régime réel : évolutions 2026 entre meublé classé et non classé.',
    breadcrumbLabel: 'Micro-BIC 2026',
    ogImageKey: 'articleMicroBic2026',
  },
  '/actualites/airbnb-residence-principale-limite-90-jours': {
    title: 'Airbnb en résidence principale : la limite des 90 jours',
    description:
      "Airbnb en résidence principale : 120 jours par an par défaut, jusqu'à 90 si la commune l'abaisse. Qui est concerné, quelle amende, que vérifier ?",
    breadcrumbLabel: 'Limite des 90 jours',
    ogImageKey: 'articleResidence90Jours',
  },
  '/actualites/copropriete-location-touristique-reglement': {
    title: 'Copropriété et location touristique',
    description:
      'Ce que le règlement de copropriété peut prévoir pour la location touristique depuis les évolutions récentes.',
    breadcrumbLabel: 'Copropriété et location',
    ogImageKey: 'articleCoproprieteReglement',
  },
  '/actualites/taxe-de-sejour-2026-pourquoi-le-classement-change-la-donne': {
    title: 'Taxe de séjour 2026 : pourquoi le classement change la donne',
    description:
      'Meublé classé ou non classé, barèmes 2026 et 2027, taux, plafonds et surtaxes : voici comment le classement change concrètement la taxe de séjour.',
    breadcrumbLabel: 'Taxe de séjour 2026',
    ogImageKey: 'articleTaxeDeSejour2026',
  },
  '/actualites/meuble-classe-non-classe-seuils-micro-bic': {
    title: "Meublé classé + non classé : comment s'appliquent les seuils micro-BIC ?",
    description:
      'Vous avez un meublé classé et un non classé ? Voici comment lire les seuils micro-BIC, les abattements et le passage au réel sans tout mélanger.',
    breadcrumbLabel: 'Seuils micro-BIC classé et non classé',
    ogImageKey: 'articleMeubleClasseNonClasse',
  },
  '/actualites/facturation-electronique-2026-proprietaires-meubles': {
    title: 'Facturation électronique 2026 : les propriétaires de meublés sont-ils concernés ?',
    description:
      "Réception, émission, e-reporting, calendrier, sanctions : voici ce qui s'applique vraiment aux propriétaires de meublés de tourisme.",
    breadcrumbLabel: 'Facturation électronique 2026',
    ogImageKey: 'articleFacturationElectronique2026',
  },
  '/actualites/dpe-meubles-tourisme-2026-2034': {
    title: 'DPE des meublés de tourisme : règles 2026 et échéance 2034',
    description:
      'Faut-il déjà un DPE pour louer un meublé de tourisme ? Changement d\u2019usage, résidence principale, règle 2034 : voici ce qu\u2019il faut vérifier.',
    breadcrumbLabel: 'DPE des meublés de tourisme',
    ogImageKey: 'articleDpeMeublesTourisme',
  },
  '/actualites/api-meubles-declaration-meuble-tourisme': {
    title: 'API Meublés : déclaration obligatoire des meublés de tourisme',
    description:
      'Tous les propriétaires de meublés de tourisme devront demander un numéro d\u2019enregistrement national via API Meublés. Voici ce qui change à partir du 20 mai 2026.',
    breadcrumbLabel: 'API Meublés : déclaration obligatoire',
    ogImageKey: 'articleApiMeubles',
  },
  '/actualites/airbnb-booking-abritel-donnees-communes-api-meubles': {
    title: 'Airbnb, Booking, Abritel : données transmises aux communes',
    description:
      "API Meublés, plateformes, numéro d'enregistrement, jours loués : voici quelles données sont transmises aux communes et ce que cela change.",
    breadcrumbLabel: 'Données des plateformes transmises aux communes',
    ogImageKey: 'articleTransmissionDonnees',
  },
  '/actualites/que-faire-apres-classement-meuble-tourisme': {
    title: 'Que faire après le classement d’un meublé de tourisme ?',
    description:
      'Affichage, déclaration, taxe de séjour et plateformes : suivez les démarches à effectuer après le classement de votre meublé de tourisme.',
    breadcrumbLabel: 'Après la décision de classement',
    ogImageKey: 'articleApresClassement',
  },
  '/actualites/preparer-visite-classement-meuble-tourisme': {
    lastModified: '2026-07-19',
    title: 'Préparer la visite de classement de son meublé',
    description:
      '133 critères, vaisselle, équipements, documents et informations clients : les points à vérifier avant la visite de classement de votre meublé.',
    breadcrumbLabel: 'Préparer la visite de classement',
    ogImageKey: 'articlePreparerVisiteClassement',
    locale: 'fr',
    routeId: 'preparerVisiteClassementArticle',
  },
  '/actualites/voyageur-refuse-quitter-meuble-tourisme-loi-ripost': {
    lastModified: '2026-08-30',
    title: 'Voyageur qui refuse de partir : ce que prévoit la loi RIPOST',
    description:
      'La loi RIPOST, promulguée le 18 août 2026, ouvre une procédure si un voyageur refuse de quitter un meublé après son séjour. Ce qui change, les délais et les démarches.',
    breadcrumbLabel: 'Voyageur qui refuse de partir : loi RIPOST',
    ogImageKey: 'articleRipostVoyageurRefuseQuitter',
  },
  '/actualites/plf-2027-meubles-tourisme': {
    lastModified: '2026-11-01',
    title: 'PLF 2027 et meublés de tourisme : les mesures à suivre',
    description:
      'Micro-BIC à 71 % pour les meublés classés, plafonnement de l’amortissement LMNP retiré : ce que les députés ont changé dans le PLF 2027 le 30 octobre.',
    breadcrumbLabel: 'PLF 2027 et meublés de tourisme',
    ogImageKey: 'articlePlf2027MeublesTourisme',
  },
  '/recrutement': {
    lastModified: '2026-07-10',
    title: 'Recrutement consultant classement meublés de tourisme',
    description:
      'Etoilys recherche des consultants indépendants pour réaliser des visites de classement de meublés de tourisme sur leur secteur. Formation, outils métier et demandes entrantes selon zone.',
    breadcrumbLabel: 'Recrutement',
    ogImageKey: 'recrutementInspection',
  },
  '/contact': {
    lastModified: '2026-09-19',
    title: 'Contact',
    description:
      'Coordonnées et formulaire de contact pour échanger avec Etoilys sur le classement des meublés de tourisme.',
    breadcrumbLabel: 'Contact',
    locale: 'fr',
    routeId: 'contact',
  },
  '/demande-classement': {
    lastModified: '2026-09-20',
    title: 'Demande de classement meublé de tourisme',
    description:
      'Demandez le classement de votre meublé de tourisme. Procédure simple. Etoilys vous recontacte sous 24h pour organiser la visite.',
    breadcrumbLabel: 'Demande de classement',
    locale: 'fr',
    routeId: 'demandeClassement',
  },
  '/confidentialite': {
    lastModified: '2026-07-10',
    title: 'Politique de confidentialité',
    description:
      'Informations sur le traitement des données personnelles dans le cadre des services Etoilys.',
    breadcrumbLabel: 'Confidentialité',
    locale: 'fr',
    routeId: 'confidentialite',
  },
  '/en/articles/prepare-holiday-rental-star-rating-inspection': {
    lastModified: '2026-07-19',
    title: "Prepare for your holiday rental's star-rating inspection",
    description:
      'Prepare your holiday rental for its French star-rating inspection: 133 criteria, equipment, tableware, guest information and a practical checklist.',
    breadcrumbLabel: 'How to prepare your holiday rental for its star-rating inspection',
    ogImageKey: 'articlePreparerVisiteClassement',
    locale: 'en',
    routeId: 'preparerVisiteClassementArticle',
  },
  '/nl/artikelen/vakantiewoning-voorbereiden-inspectiebezoek-sterrenclassificatie': {
    lastModified: '2026-07-19',
    title: 'Vakantiewoning voorbereiden op sterrenclassificatie',
    description:
      'Bereid uw vakantiewoning voor op het inspectiebezoek voor de sterrenclassificatie: 133 criteria, servies, uitrusting en een handige checklist.',
    breadcrumbLabel:
      'Hoe bereidt u uw vakantiewoning voor op het inspectiebezoek voor de sterrenclassificatie?',
    ogImageKey: 'articlePreparerVisiteClassement',
    locale: 'nl',
    routeId: 'preparerVisiteClassementArticle',
  },
  '/en': {
    lastModified: '2026-07-10',
    title: 'Official classification of your furnished tourist accommodation',
    description:
      'Etoilys carries out official classification inspections of furnished tourist accommodation in its service areas. Cofrac-accredited inspection body.',
    breadcrumbLabel: 'Home',
    ogImageKey: 'homeHero',
    lcpImageKey: 'homeHero',
    lcpImageSizes: '(min-width: 900px) 50vw, 100vw',
    locale: 'en',
    routeId: 'home',
  },
  '/en/furnished-tourist-accommodation-classification': {
    lastModified: '2026-07-10',
    title: 'Official classification of furnished tourist accommodation',
    description:
      'Understand the French official classification of furnished tourist accommodation: star rating, validity, accredited body, inspection and criteria.',
    breadcrumbLabel: 'Classification',
    locale: 'en',
    routeId: 'classement',
  },
  '/en/benefits-of-furnished-tourist-accommodation-classification': {
    lastModified: '2026-11-09',
    title: 'Benefits of official furnished tourist accommodation classification',
    description:
      'Tax regime, tourist tax, visibility, traveller trust and official signs: discover the benefits of official furnished tourist accommodation classification.',
    breadcrumbLabel: 'Classification benefits',
    ogImageKey: 'pourquoiReferencement',
    locale: 'en',
    routeId: 'avantages',
  },
  '/en/classification-requirements': {
    lastModified: '2026-07-10',
    title: 'Requirements for furnished tourist accommodation classification',
    description:
      'Key requirements before a French furnished tourist accommodation classification request: surface area, equipment, property condition and eligible rooms.',
    breadcrumbLabel: 'Requirements',
    locale: 'en',
    routeId: 'prerequis',
  },
  '/en/classification-process': {
    lastModified: '2026-07-10',
    title: 'Furnished tourist accommodation classification process',
    description:
      'Steps in a French furnished tourist accommodation classification request: contact, inspection, report, classification proposal and five-year validity.',
    breadcrumbLabel: 'Process',
    locale: 'en',
    routeId: 'procedure',
  },
  '/en/faq': {
    lastModified: '2026-07-10',
    title: 'FAQ on furnished tourist accommodation classification',
    description:
      'Frequently asked questions about French furnished tourist accommodation classification, tax regime, tourist tax, process, validity and obligations.',
    breadcrumbLabel: 'FAQ',
    locale: 'en',
    routeId: 'faq',
  },
  '/en/contact': {
    lastModified: '2026-09-19',
    title: 'Contact',
    description:
      'Contact details and form for questions about Etoilys and the French furnished tourist accommodation classification process.',
    breadcrumbLabel: 'Contact',
    locale: 'en',
    routeId: 'contact',
  },
  '/en/request-a-classification': {
    lastModified: '2026-09-20',
    title: 'Classification request',
    description:
      'Submit your furnished tourist accommodation classification request to Etoilys in a few minutes.',
    breadcrumbLabel: 'Request a classification',
    locale: 'en',
    routeId: 'demandeClassement',
  },
  '/en/privacy-policy': {
    lastModified: '2026-07-10',
    title: 'Privacy policy',
    description:
      'Information about personal data processing in connection with Etoilys services and public forms.',
    breadcrumbLabel: 'Privacy policy',
    locale: 'en',
    routeId: 'confidentialite',
  },
  '/nl': {
    lastModified: '2026-09-07',
    title: 'Vakantiewoning classificeren in Frankrijk',
    description:
      'Etoilys voert officiële inspecties uit voor de sterrenclassificatie van vakantiewoningen in zijn werkgebieden in Frankrijk. Geaccrediteerd door Cofrac.',
    breadcrumbLabel: 'Home',
    ogImageKey: 'homeHero',
    lcpImageKey: 'homeHero',
    lcpImageSizes: '(min-width: 900px) 50vw, 100vw',
    locale: 'nl',
    routeId: 'home',
  },
  '/nl/classificatie-vakantiewoning-frankrijk': {
    lastModified: '2026-07-11',
    title: 'Vakantiewoning classificeren in Frankrijk',
    description:
      'Begrijp de Franse officiële classificatie van een vakantiewoning: sterren, geldigheid, erkende inspectie-instelling, inspectie en criteria.',
    breadcrumbLabel: 'Classificatie',
    locale: 'nl',
    routeId: 'classement',
  },
  '/nl/voordelen-classificatie-vakantiewoning': {
    lastModified: '2026-11-09',
    title: 'Voordelen van classificatie voor uw vakantiewoning',
    description:
      'Fiscaal regime, toeristenbelasting, officiële sterren en toeristische referenties: de concrete effecten van de classificatie van een Franse vakantiewoning.',
    breadcrumbLabel: 'Voordelen van classificatie',
    ogImageKey: 'pourquoiReferencement',
    locale: 'nl',
    routeId: 'avantages',
  },
  '/nl/voorwaarden-classificatie-vakantiewoning': {
    lastModified: '2026-07-11',
    title: 'Voorwaarden voor classificatie van een vakantiewoning',
    description:
      'Belangrijke voorwaarden vóór een Franse classificatieaanvraag: oppervlakte, uitrusting, staat van de woning en meetellende ruimtes.',
    breadcrumbLabel: 'Voorwaarden',
    locale: 'nl',
    routeId: 'prerequis',
  },
  '/nl/classificatieprocedure-vakantiewoning': {
    lastModified: '2026-07-11',
    title: 'Classificatieprocedure vakantiewoning',
    description:
      'De stappen van een classificatieaanvraag: contact, inspectiebezoek, rapport, classificatievoorstel en geldigheid van vijf jaar.',
    breadcrumbLabel: 'Procedure',
    locale: 'nl',
    routeId: 'procedure',
  },
  '/nl/faq': {
    lastModified: '2026-07-11',
    title: 'FAQ over classificatie van vakantiewoningen in Frankrijk',
    description:
      'Veelgestelde vragen over de Franse classificatie van vakantiewoningen, fiscaliteit, toeristenbelasting, procedure, geldigheid en verplichtingen.',
    breadcrumbLabel: 'FAQ',
    locale: 'nl',
    routeId: 'faq',
  },
  '/nl/contact': {
    lastModified: '2026-09-19',
    title: 'Contact',
    description:
      'Contactgegevens en formulier voor vragen over Etoilys en de Franse classificatieprocedure voor vakantiewoningen.',
    breadcrumbLabel: 'Contact',
    locale: 'nl',
    routeId: 'contact',
  },
  '/nl/classificatie-aanvragen': {
    lastModified: '2026-09-20',
    title: 'Classificatie aanvragen',
    description:
      'Dien in enkele minuten uw aanvraag in voor de officiële classificatie van uw vakantiewoning in de momenteel bediende gebieden.',
    breadcrumbLabel: 'Classificatie aanvragen',
    locale: 'nl',
    routeId: 'demandeClassement',
  },
  '/nl/privacybeleid': {
    lastModified: '2026-07-11',
    title: 'Privacybeleid',
    description:
      'Informatie over de verwerking van persoonsgegevens in het kader van de diensten en openbare formulieren van Etoilys.',
    breadcrumbLabel: 'Privacybeleid',
    locale: 'nl',
    routeId: 'confidentialite',
  },
  '/en/tourist-tax-simulator': {
    lastModified: '2026-07-11',
    title: 'Tourist tax simulator: classified and unclassified accommodation',
    description:
      'Compare French tourist tax for classified and unclassified furnished tourist accommodation using local 2026 rates, the nightly price and the number of guests.',
    breadcrumbLabel: 'Tourist tax simulator',
    ogImageKey: 'simulateurTaxeSejour',
    locale: 'en',
    routeId: 'simulateurTaxeSejour',
  },
  '/en/furnished-tourist-accommodation-tax-simulator': {
    lastModified: '2026-07-11',
    title: '2026 tax simulator for classified furnished tourist accommodation',
    description:
      'Compare the estimated 2026 micro-BIC taxation of classified and unclassified furnished tourist accommodation using the applicable thresholds and allowances.',
    breadcrumbLabel: 'Tax simulator',
    ogImageKey: 'simulateurFiscalClassement',
    locale: 'en',
    routeId: 'simulateurFiscalClassement',
  },
  '/mentions-legales': {
    lastModified: '2026-07-10',
    title: 'Mentions légales',
    description: "Mentions légales et informations d'édition du site Etoilys.",
    breadcrumbLabel: 'Mentions légales',
  },
};

export const NOT_FOUND_SEO: SeoRouteConfig = {
  title: 'Page non trouvée',
  description: "La page demandée n'existe pas ou n'est plus disponible.",
  robots: 'noindex,follow',
  indexable: false,
  prerender: false,
  locale: 'fr',
  includeCanonical: false,
  includeStructuredData: false,
  isNotFound: true,
};

export const NOT_FOUND_SEO_EN: SeoRouteConfig = {
  title: 'Page not found',
  description: 'The requested page does not exist or is no longer available.',
  robots: 'noindex,follow',
  indexable: false,
  prerender: false,
  locale: 'en',
  includeCanonical: false,
  includeStructuredData: false,
  isNotFound: true,
};

export const NOT_FOUND_SEO_NL: SeoRouteConfig = {
  title: 'Pagina niet gevonden',
  description: 'De gevraagde pagina bestaat niet of is niet meer beschikbaar.',
  robots: 'noindex,follow',
  indexable: false,
  prerender: false,
  locale: 'nl',
  includeCanonical: false,
  includeStructuredData: false,
  isNotFound: true,
};

const DYNAMIC_SEO_ROUTES: Array<{ pattern: RegExp; config: SeoRouteConfig }> = [
  {
    pattern: /^\/simulateur\/[^/]+$/,
    config: SIMULATION_DETAIL_SEO,
  },
];

function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  if (pathname === '/') return pathname;
  return pathname.replace(/\/+$/, '') || '/';
}

function applyLocaleIndexing(route: SeoRouteConfig): SeoRouteConfig {
  const locale = route.locale ?? DEFAULT_LOCALE;

  if (isContentReadyForIndexing(locale, route.routeId)) {
    return route;
  }

  return {
    ...route,
    robots: 'noindex,follow',
    indexable: false,
    prerender: false,
  };
}

export function getSeoRouteConfig(pathname: string): SeoRouteConfig {
  const normalizedPath = normalizePath(pathname);
  const localEntry = getLocalRegistryEntryByPath(normalizedPath);

  if (localEntry !== undefined && !isLocalRegistryEntryPublished(localEntry.id)) {
    return applyLocaleIndexing(NOT_FOUND_SEO);
  }

  const route =
    SEO_ROUTES[normalizedPath] ??
    DYNAMIC_SEO_ROUTES.find((route) => route.pattern.test(normalizedPath))?.config ??
    (getHtmlLang(normalizedPath) === 'en'
      ? NOT_FOUND_SEO_EN
      : getHtmlLang(normalizedPath) === 'nl'
        ? NOT_FOUND_SEO_NL
        : NOT_FOUND_SEO);

  return applyLocaleIndexing(route);
}

export function getCanonicalUrl(pathname: string): string {
  const normalizedPath = normalizePath(pathname);
  return normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
}

export function getHtmlLang(pathname: string): Locale {
  return getLocaleFromPath(normalizePath(pathname));
}

export function getOgLocale(pathname: string): string {
  return OG_LOCALES[getHtmlLang(pathname)];
}

function pathnameFromSiteUrl(url: string): string {
  return url.startsWith(SITE_URL) ? url.slice(SITE_URL.length) || '/' : url;
}

function getIndexableLocalizedAlternates(pathname: string): SeoAlternateLink[] {
  return getAlternateLocaleLinks(normalizePath(pathname), SITE_URL)
    .map((link): SeoAlternateLink => ({ hreflang: link.locale, href: link.href }))
    .filter((link) => isIndexableRoute(getSeoRouteConfig(pathnameFromSiteUrl(link.href))));
}

export function getSeoAlternateLinks(pathname: string): SeoAlternateLink[] {
  const routeId = getRouteIdFromPath(pathname);

  if (routeId === null || !isIndexableRoute(getSeoRouteConfig(pathname))) {
    return [];
  }

  const alternates = getIndexableLocalizedAlternates(pathname);

  if (alternates.length < 2) {
    return [];
  }

  const defaultAlternate = alternates.find((alternate) => alternate.hreflang === DEFAULT_LOCALE);

  return defaultAlternate
    ? [...alternates, { hreflang: 'x-default', href: defaultAlternate.href }]
    : alternates;
}

export function getSitemapAlternateLinks(pathname: string): SeoAlternateLink[] {
  return getSeoAlternateLinks(pathname);
}

function isIndexableRoute(route: SeoRouteConfig): boolean {
  const locale = route.locale ?? DEFAULT_LOCALE;
  if (!isContentReadyForIndexing(locale, route.routeId)) {
    return false;
  }
  if (route.robots?.includes('noindex')) {
    return false;
  }
  return route.indexable ?? true;
}

function isPrerenderRoute(route: SeoRouteConfig): boolean {
  if (!isIndexableRoute(route)) {
    return false;
  }
  return route.prerender ?? true;
}

export function getAllKnownPaths(): string[] {
  return Object.keys(SEO_ROUTES);
}

export function getIndexablePaths(): string[] {
  return Object.entries(SEO_ROUTES)
    .filter(([, route]) => isIndexableRoute(route))
    .filter(([pathname]) => !pathname.includes(':'))
    .map(([pathname]) => pathname);
}

export function getPrerenderPaths(): string[] {
  return Object.entries(SEO_ROUTES)
    .filter(([, route]) => isPrerenderRoute(route))
    .filter(([pathname]) => !pathname.includes(':'))
    .map(([pathname]) => pathname);
}

export function getBreadcrumbItems(pathname: string): BreadcrumbItem[] {
  const normalizedPath = normalizePath(pathname);
  const route = getSeoRouteConfig(normalizedPath);
  const locale = getHtmlLang(normalizedPath);

  if (route.isNotFound === true || route.routeId === 'home' || normalizedPath === '/') {
    return [];
  }

  const homeByLocale: Record<Locale, BreadcrumbItem> = {
    fr: { name: 'Accueil', url: `${SITE_URL}/` },
    en: { name: 'Home', url: `${SITE_URL}/en` },
    nl: { name: 'Home', url: `${SITE_URL}/nl` },
  };
  const home = homeByLocale[locale];

  if (normalizedPath.startsWith('/actualites/') && normalizedPath !== '/actualites') {
    return [
      home,
      { name: 'Actualités', url: `${SITE_URL}/actualites` },
      {
        name: route.breadcrumbLabel ?? route.title,
        url: getCanonicalUrl(normalizedPath),
      },
    ];
  }

  if (route.breadcrumbParentPaths !== undefined && route.breadcrumbParentPaths.length > 0) {
    return [
      home,
      ...route.breadcrumbParentPaths.map((parentPath) => {
        const parentConfig = getSeoRouteConfig(parentPath);
        return {
          name: parentConfig.breadcrumbLabel ?? parentConfig.title,
          url: getCanonicalUrl(parentPath),
        };
      }),
      {
        name: route.breadcrumbLabel ?? route.title,
        url: getCanonicalUrl(normalizedPath),
      },
    ];
  }

  return [
    home,
    {
      name: route.breadcrumbLabel ?? route.title,
      url: getCanonicalUrl(normalizedPath),
    },
  ];
}

export function shouldRenderVisibleBreadcrumbs(pathname: string): boolean {
  const normalizedPath = normalizePath(pathname);
  if (normalizedPath === '/zones-intervention') {
    return true;
  }

  const entry = getLocalRegistryEntryByPath(normalizedPath);
  return entry === undefined ? false : isLocalRegistryEntryPublished(entry.id);
}
