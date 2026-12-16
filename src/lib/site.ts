/**
 * Informations du site, tarifs et contenus partagés.
 * Les tarifs sont centralisés ici : les modifier met à jour la page, les données
 * structurées (JSON-LD) et la FAQ en une fois.
 */

export const SITE = {
  name: "Boost My Commerce",
  url: "https://boostmycommerce.hamadine-services.com",
  tagline: "Votre commerce, bien visible sur Google Maps.",
  description:
    "Création, optimisation et suivi de fiches Google (Google Business Profile) pour les commerces du Niger : photos, horaires, publications, réponses aux avis. Audit gratuit sous 48 h.",
  locale: "fr_FR",
  /** Service proposé par HAM Global Words (même équipe, mêmes coordonnées). */
  operator: {
    name: "HAM Global Words",
    founder: "Hamadine AG Moctar",
    url: "https://hamadine-services.com",
  },
  email: "global-words@hamadine-services.com",
  phone: "+227 77 64 18 00",
  phoneRaw: "22777641800",
  address: {
    street: "Boulevard Mali Béro, Plateau / Koira Kano",
    city: "Niamey",
    country: "Niger",
    countryCode: "NE",
  },
  hours: "Du lundi au vendredi, 8 h – 18 h",
  /**
   * Point de réception des demandes d'audit (back-office HAM Global Words).
   * Remplaçable à la construction par PUBLIC_AUDIT_ENDPOINT (tests en local).
   */
  auditEndpoint: import.meta.env.PUBLIC_AUDIT_ENDPOINT || "https://hamadine-services.com/api/boost-audit",
} as const;

export function whatsappLink(text: string): string {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_AUDIT = whatsappLink(
  "Bonjour, je souhaite un audit gratuit de la fiche Google de mon commerce.",
);

export type Offer = {
  id: string;
  name: string;
  price: number;
  /** Texte affiché après le prix. */
  unit: string;
  summary: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const OFFERS: Offer[] = [
  {
    id: "audit",
    name: "Audit de votre fiche",
    price: 0,
    unit: "gratuit",
    summary: "Pour savoir où vous en êtes, sans rien payer ni vous engager.",
    features: [
      "Analyse de votre fiche, ou de son absence",
      "Comparaison avec 3 concurrents proches",
      "Les 5 améliorations les plus utiles, par ordre de priorité",
      "Envoyé sur WhatsApp sous 48 h ouvrées",
    ],
    cta: "Demander mon audit",
  },
  {
    id: "mise-en-place",
    name: "Mise en place",
    price: 35000,
    unit: "FCFA, une seule fois",
    summary: "Une fiche complète, vérifiée et prête à attirer des clients.",
    features: [
      "Création de la fiche ou reprise d'une fiche existante",
      "Accompagnement pour la vérification par Google",
      "Catégories, description, horaires, zone desservie",
      "Jusqu'à 15 photos choisies et retouchées",
      "Produits et services, bouton WhatsApp, lien d'itinéraire",
      "Lien et QR code pour demander des avis à vos clients",
    ],
    cta: "Commencer par l'audit",
    featured: true,
  },
  {
    id: "suivi",
    name: "Suivi mensuel",
    price: 15000,
    unit: "FCFA / mois",
    summary: "Votre fiche reste vivante, sans que vous ayez à y penser.",
    features: [
      "4 publications par mois (offres, nouveautés, événements)",
      "Réponse à chaque avis sous 48 h, validée par vous sur WhatsApp",
      "Horaires des fêtes et du Ramadan mis à jour",
      "Nouvelles photos chaque mois",
      "Rapport mensuel : vues, appels, demandes d'itinéraire",
      "Sans engagement, arrêt possible chaque mois",
    ],
    cta: "Commencer par l'audit",
  },
];

export function formatFcfa(n: number): string {
  return new Intl.NumberFormat("fr-FR").format(n).replace(/ | /g, " ");
}

export const SECTORS = [
  "Restaurant ou maquis",
  "Pharmacie",
  "Clinique ou cabinet médical",
  "Hôtel ou auberge",
  "Garage ou pièces auto",
  "Boutique ou supermarché",
  "Salon de coiffure ou de beauté",
  "École ou centre de formation",
  "Autre activité",
] as const;

export const CITIES = ["Niamey", "Maradi", "Zinder", "Tahoua", "Agadez", "Dosso", "Tillabéri", "Diffa", "Arlit", "Birni N'Konni"] as const;

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Qu'est-ce qu'une fiche Google ?",
    a: "C'est la carte d'identité gratuite de votre commerce sur Google Search et Google Maps (Google l'appelle « Google Business Profile »). Elle affiche votre adresse, vos horaires, vos photos, vos avis et un bouton pour vous appeler ou venir jusqu'à vous.",
  },
  {
    q: "Ma fiche existe déjà, ou quelqu'un d'autre l'a créée. Pouvez-vous la reprendre ?",
    a: "Oui. Google prévoit une procédure pour revendiquer une fiche existante. Nous vous guidons pour qu'elle revienne à votre nom, puis nous la complétons.",
  },
  {
    q: "Garantissez-vous la première place sur Google Maps ?",
    a: "Non, et méfiez-vous de ceux qui le promettent : Google seul décide du classement. Il dit tenir compte de la pertinence de la fiche, de la distance avec la personne qui cherche et de la notoriété du commerce. Nous travaillons sur tout ce qui dépend de vous : une fiche complète, juste, active et des avis auxquels on répond.",
  },
  {
    q: "Combien de temps avant de voir un effet ?",
    a: "La vérification par Google prend de quelques jours à quelques semaines selon la méthode qu'il propose. Une fois la fiche complète et active, les premiers changements (vues, appels, itinéraires) se voient en général en quelques semaines. Votre rapport mensuel vous le montre avec les chiffres de Google.",
  },
  {
    q: "Qui reste propriétaire de la fiche ?",
    a: "Vous, toujours. Nous sommes ajoutés comme gestionnaires et vous pouvez nous retirer à tout moment depuis votre compte Google. Nous ne vous demandons jamais votre mot de passe.",
  },
  {
    q: "Les réponses aux avis sont-elles automatiques ?",
    a: "Nous les rédigeons, avec l'aide d'outils d'intelligence artificielle, puis nous vous les envoyons sur WhatsApp. Rien n'est publié sans votre accord. Nous ne créons jamais de faux avis : c'est interdit par Google et cela peut faire supprimer une fiche.",
  },
  {
    q: "Je n'ai pas de site internet. Est-ce un problème ?",
    a: "Non. Pour beaucoup de commerces, la fiche Google suffit : elle peut renvoyer vers votre WhatsApp ou votre page Facebook. Si vous voulez un site plus tard, HAM Global Words en réalise aussi.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Après l'audit gratuit, vous recevez un devis. Le paiement se fait par MyNita, par Mobile Money ou par virement, avec un reçu. Le suivi mensuel est sans engagement : vous pouvez l'arrêter chaque mois.",
  },
  {
    q: "Qui est derrière Boost My Commerce ?",
    a: "Boost My Commerce est un service de HAM Global Words, le studio de Hamadine AG Moctar à Niamey (traduction, sites et applications web). Vous avez un seul interlocuteur, joignable sur WhatsApp.",
  },
];
