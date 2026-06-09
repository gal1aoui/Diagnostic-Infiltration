import {
  Buildings,
  ClipboardText,
  Drop,
  FileMagnifyingGlass,
  Handshake,
  HouseLine,
  MagnifyingGlass,
  MapPin,
  Scales,
  ShieldCheck,
  Warning,
  Waves,
} from "@phosphor-icons/react/dist/ssr";

export const REQUIRED_SERVICES = [
  {
    slug: "diagnostic-infiltration",
    title: "Diagnostic infiltration",
    shortTitle: "Diagnostic",
    summary:
      "Inspection sur site pour comprendre l'origine réelle d'une infiltration avant tout engagement de travaux.",
    body: "## Une inspection indépendante avant travaux\n\nNous analysons les symptômes, le contexte du bâtiment et les devis déjà reçus afin de distinguer l'urgence, les causes probables et les travaux réellement nécessaires.\n\n## Ce que vous recevez\n\n- Inspection des zones touchées\n- Lecture critique des symptômes d'humidité\n- Hypothèses de causes classées par probabilité\n- Priorités d'action avant dépenses importantes\n- Synthèse claire pour propriétaire, PPE ou régie",
    icon: MagnifyingGlass,
  },
  {
    slug: "recherche-fuite",
    title: "Recherche de fuite",
    shortTitle: "Fuite",
    summary:
      "Identification des causes probables d'une fuite ou d'une entrée d'eau sans démarrer directement un chantier lourd.",
    body: "## Identifier la cause probable\n\nLa recherche de fuite sert à éviter les décisions trop rapides : ouvrir une terrasse, refaire une toiture ou remplacer un drainage sans preuve suffisante.\n\n## Points analysés\n\n- Traces visibles et zones actives\n- Terrasse, balcon, toiture, façade ou sous-sol\n- Conditions d'apparition de l'eau\n- Historique des interventions précédentes\n- Recommandations pour investigations complémentaires",
    icon: Drop,
  },
  {
    slug: "analyse-devis-etancheite",
    title: "Analyse de devis étanchéité",
    shortTitle: "Analyse devis",
    summary:
      "Étude critique de devis très différents pour comprendre ce qui est justifié, excessif ou incomplet.",
    body: "## Comprendre les écarts de devis\n\nUn même problème peut générer un devis à CHF 18'000, CHF 42'000 ou CHF 75'000. L'analyse indépendante aide à vérifier si les travaux proposés répondent bien à la cause.\n\n## Analyse réalisée\n\n- Comparaison des postes et hypothèses\n- Identification des zones floues ou surdimensionnées\n- Questions à poser aux entreprises\n- Risques techniques non traités\n- Avis synthétique avant signature",
    icon: FileMagnifyingGlass,
  },
  {
    slug: "expertise-avant-travaux",
    title: "Expertise avant travaux",
    shortTitle: "Avant travaux",
    summary:
      "Avis indépendant avant de valider un chantier d'étanchéité, de drainage, de terrasse ou de toiture.",
    body: "## Décider avant d'engager un budget important\n\nL'expertise avant travaux sécurise la décision lorsque les enjeux financiers sont élevés ou lorsque plusieurs intervenants proposent des solutions contradictoires.\n\n## Cas fréquents\n\n- Terrasse ou balcon à refaire\n- Sous-sol humide ou cave infiltrée\n- Toiture suspectée\n- Façade ou joint de dilatation en cause\n- Litige entre propriétaire, PPE, régie ou assurance",
    icon: Scales,
  },
  {
    slug: "accompagnement-travaux",
    title: "Accompagnement travaux",
    shortTitle: "Accompagnement",
    summary:
      "Orientation du propriétaire et coordination d'intervenants spécialisés lorsque des travaux deviennent nécessaires.",
    body: "## Être accompagné sans conflit d'intérêt\n\nNous ne vendons pas des travaux d'étanchéité. Notre rôle est d'aider à choisir les bons spécialistes, à clarifier les priorités et à garder une lecture objective des propositions.\n\n## Accompagnement possible\n\n- Préparation des questions techniques\n- Aide à la consultation d'entreprises\n- Coordination avec spécialistes qualifiés\n- Relecture d'offres ajustées\n- Suivi de décision côté propriétaire",
    icon: Handshake,
  },
] as const;

export const REQUIRED_AREAS = [
  {
    slug: "geneve",
    name: "Genève",
    canton: "GE",
    summary:
      "Genève, Vernier, Meyrin, Lancy, Carouge, Versoix, Veyrier, Thônex, Chêne-Bougeries et Cologny.",
  },
  {
    slug: "nyon",
    name: "Nyon",
    canton: "VD",
    summary:
      "Nyon et la Côte vaudoise pour diagnostics indépendants avant travaux d'étanchéité.",
  },
  {
    slug: "gland",
    name: "Gland",
    canton: "VD",
    summary:
      "Interventions ciblées à Gland pour infiltrations, humidité persistante et analyse de devis.",
  },
  {
    slug: "rolle",
    name: "Rolle",
    canton: "VD",
    summary:
      "Diagnostics à Rolle et environs pour propriétaires, PPE et régies confrontés à des infiltrations.",
  },
  {
    slug: "morges",
    name: "Morges",
    canton: "VD",
    summary:
      "Morges, Saint-Prex, Préverenges et communes proches pour avis indépendant avant travaux.",
  },
  {
    slug: "lausanne",
    name: "Lausanne",
    canton: "VD",
    summary:
      "Lausanne, Écublens, Pully et environs pour expertise infiltration et humidité.",
  },
] as const;

export const COMMON_PROBLEMS = [
  { label: "Eau dans un sous-sol", icon: HouseLine },
  { label: "Mur humide", icon: Waves },
  { label: "Terrasse qui fuit", icon: Buildings },
  { label: "Balcon qui prend l'eau", icon: Warning },
  { label: "Toiture infiltrée", icon: ShieldCheck },
  { label: "Drainage défaillant", icon: MapPin },
] as const;

const REQUIRED_GEO_SEO_PAGES = [
  "expert-infiltration-geneve",
  "expert-infiltration-nyon",
  "expert-infiltration-gland",
  "expert-infiltration-rolle",
  "expert-infiltration-morges",
  "expert-infiltration-lausanne",
] as const;

const REQUIRED_PROBLEM_SEO_PAGES = [
  "infiltration-terrasse-geneve",
  "infiltration-balcon-geneve",
  "mur-humide-geneve",
  "recherche-fuite-toiture-geneve",
  "infiltration-sous-sol-geneve",
  "infiltration-terrasse-lausanne",
  "recherche-fuite-toiture-lausanne",
  "humidite-sous-sol-lausanne",
] as const;

export const REQUIRED_BLOG_TOPICS = [
  "Pourquoi les devis d'étanchéité varient-ils autant ?",
  "Infiltration ou condensation : comment faire la différence ?",
  "Faut-il refaire entièrement une terrasse qui fuit ?",
  "Que couvre réellement l'assurance en cas d'infiltration ?",
  "Comment savoir si un drainage est défectueux ?",
  "Les erreurs les plus fréquentes lors d'un diagnostic d'infiltration.",
] as const;

export const OLD_SERVICE_SLUGS: Record<string, string> = {
  "diagnostic-infiltration-eau": "diagnostic-infiltration",
  "detection-fuites": "recherche-fuite",
  "camera-thermique": "recherche-fuite",
  "mesure-humidite": "diagnostic-infiltration",
  "facade-toiture": "expertise-avant-travaux",
  "expertise-humidite": "diagnostic-infiltration",
  "thermographie-infrarouge": "recherche-fuite",
  "diagnostic-toiture": "expertise-avant-travaux",
  "bilan-energetique": "diagnostic-infiltration",
  "expertise-avant-achat": "expertise-avant-travaux",
};

export const REQUIRED_SEO_PAGES = [
  ...REQUIRED_GEO_SEO_PAGES,
  ...REQUIRED_PROBLEM_SEO_PAGES,
] as const;

export function getServiceBySlug(slug: string) {
  return REQUIRED_SERVICES.find((service) => service.slug === slug);
}

export function getAreaBySlug(slug: string) {
  return REQUIRED_AREAS.find((area) => area.slug === slug);
}

export function getSeoPageBySlug(slug: string) {
  if ((REQUIRED_GEO_SEO_PAGES as readonly string[]).includes(slug)) {
    const areaSlug = slug.replace("expert-infiltration-", "");
    const area = getAreaBySlug(areaSlug);
    if (!area) return null;

    return {
      slug,
      title: `Expert infiltration ${area.name}`,
      h1: `Expert en diagnostic d'infiltration à ${area.name}`,
      intro: `${area.name} : obtenez un avis indépendant avant de signer un devis d'étanchéité ou de lancer des travaux coûteux.`,
      category: "Zone",
      focus: area.summary,
    };
  }

  if ((REQUIRED_PROBLEM_SEO_PAGES as readonly string[]).includes(slug)) {
    const isLausanne = slug.endsWith("lausanne");
    const areaName = isLausanne ? "Lausanne" : "Genève";
    const readable = slug
      .replace(`-${isLausanne ? "lausanne" : "geneve"}`, "")
      .replace(/-/g, " ");

    return {
      slug,
      title: `${readable} ${areaName}`,
      h1: `${readable.charAt(0).toUpperCase()}${readable.slice(1)} à ${areaName}`,
      intro:
        "Avant de valider des travaux, un diagnostic indépendant permet de comprendre l'origine probable du problème et les décisions à prendre.",
      category: "Problème",
      focus:
        "Terrasse, balcon, toiture, sous-sol ou mur humide : le rôle du diagnostic est de clarifier la cause avant le budget.",
    };
  }

  return null;
}

export const AUDIENCES = [
  "Propriétaires",
  "PPE",
  "Régies",
  "Investisseurs immobiliers",
] as const;

export const PROOF_POINTS = [
  {
    title: "Avis indépendant",
    description: "Nous ne vendons pas les travaux que nous analysons.",
    icon: ClipboardText,
  },
  {
    title: "Vision bâtiment",
    description:
      "Terrasse, toiture, façade, drainage et sous-sol sont lus ensemble.",
    icon: Buildings,
  },
  {
    title: "Décision claire",
    description:
      "Vous savez quoi demander, quoi comparer et quoi éviter avant de signer.",
    icon: ShieldCheck,
  },
] as const;
