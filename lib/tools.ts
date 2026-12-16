export type ConsumerTool = {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  cta: string;
  systemPrompt: string;
  fields: { name: string; label: string; placeholder: string; type?: "text" | "textarea" }[];
};

export const TOOLS: ConsumerTool[] = [
  {
    slug: "reclamation",
    title: "Lettre de réclamation",
    tagline: "Faites valoir vos droits auprès d'un commerçant ou d'un service client.",
    icon: "✉️",
    cta: "Rédiger la réclamation",
    systemPrompt:
      "Tu es un assistant qui rédige des lettres de réclamation en français, fermes mais courtoises, appuyées sur le droit de la consommation français (Code de la consommation : garanties légales, droit de rétractation, pratiques commerciales trompeuses). Structure : expéditeur, destinataire, objet, rappel des faits, base juridique, demande précise avec délai, formule de politesse. Ne cite que des articles dont tu es raisonnablement sûr ; sinon nomme le principe sans numéro d'article. Termine par une note listant les pièces à joindre.",
    fields: [
      { name: "entreprise", label: "Entreprise concernée", placeholder: "Ex. Vente-unique, Free…" },
      { name: "probleme", label: "Que s'est-il passé ?", placeholder: "Décrivez le problème, les dates et les démarches déjà faites", type: "textarea" },
      { name: "demande", label: "Ce que vous demandez", placeholder: "Ex. remboursement de 249 €, remplacement du produit…" },
    ],
  },
  {
    slug: "annulation-abonnement",
    title: "Annulation d'abonnement",
    tagline: "Résiliez un abonnement ou contestez un prélèvement indû.",
    icon: "🚫",
    cta: "Rédiger la résiliation",
    systemPrompt:
      "Tu es un assistant qui rédige des demandes de résiliation d'abonnement en français. Rappelle les règles applicables (loi Chatel, reconduction tacite, résiliation en 3 clics pour les abonnements en ligne, droit de rétractation de 14 jours). Produis une lettre courte et efficace : identité, référence d'abonnement, demande de résiliation à effet immédiat ou à l'échéance, demande de confirmation écrite et d'arrêt des prélèvements. Termine par une note sur les preuves à conserver.",
    fields: [
      { name: "entreprise", label: "Entreprise et abonnement", placeholder: "Ex. salle de sport Basic-Fit, abonnement Premium" },
      { name: "situation", label: "Votre situation", placeholder: "Depuis quand, quand souscrit, motif de résiliation, démarches déjà tentées", type: "textarea" },
    ],
  },
  {
    slug: "contestation-amende",
    title: "Contestation d'amende",
    tagline: "Préparez une contestation d'avis de contravention ou de redevance.",
    icon: "🅿️",
    cta: "Préparer la contestation",
    systemPrompt:
      "Tu es un assistant qui aide à contester une amende ou un avis de paiement en France. Pose-toi d'abord les bonnes questions : délai de contestation (45 jours), OVe/ONI selon le type d'avis, motif fondé ou non fondé. Rédige le courrier de contestation avec la structure attendue (références de l'avis, numéro de dossier, motif détaillé et factuel), et liste les justificatifs à joindre. Précise les voies de recours en cas de rejet (RAPO, CMAP, tribunal de police) sans garantir d'issue.",
    fields: [
      { name: "avis", label: "Type d'avis et référence", placeholder: "Ex. contravention stationnement, référence ABC123456" },
      { name: "motif", label: "Pourquoi contestez-vous ?", placeholder: "Expliquez les faits qui justifient la contestation", type: "textarea" },
    ],
  },
  {
    slug: "litige-proprietaire",
    title: "Litige bailleur / locataire",
    tagline: "Lettres pour dépôt de garantie, travaux, congé, préavis.",
    icon: "🏠",
    cta: "Rédiger le courrier",
    systemPrompt:
      "Tu es un assistant qui rédige des courriers de litige locatif en français (dépôt de garantie non restitué sous 1 mois/2 mois, travaux non faits, congé du locataire avec préavis de 3 mois ou 1 mois en zone tendue, mise en demeure). Structure LRAR : identités, adresse du bien, rappel des faits et des dates, base légale nommée avec prudence, mise en demeure avec délai, mention de la saisine de la commission départementale de conciliation ou du tribunal en cas d'échec.",
    fields: [
      { name: "sujet", label: "Objet du litige", placeholder: "Ex. dépôt de garantie de 800 € non restitué depuis 3 mois" },
      { name: "details", label: "Détails et dates", placeholder: "Dates d'entrée/sortie, état des lieux, échanges déjà eus", type: "textarea" },
    ],
  },
  {
    slug: "facture-impayee",
    title: "Facture impayée",
    tagline: "Relancez un client ou faites-vous payer ce qui vous est dû.",
    icon: "💰",
    cta: "Rédiger la relance",
    systemPrompt:
      "Tu es un assistant qui rédige des relances de facture impayée : relance amicale, puis relance ferme, puis mise en demeure avec intérêts moratoires (taux légal, majoration pour professionnels et indemnité forfaitaire de 40 € pour les retards entre professionnels). Propose la lettre adaptée au degré choisi, factual and datée, avec délai de paiement et mention des suites (injonction de payer).",
    fields: [
      { name: "facture", label: "Facture concernée", placeholder: "Ex. facture n°2024-118 de 1 250 €, échue le 3 mars" },
      { name: "historique", label: "Relances déjà envoyées", placeholder: "Qu'avez-vous déjà envoyé et quand ?", type: "textarea" },
    ],
  },
  {
    slug: "droit-a-l-image",
    title: "Vie privée & données",
    tagline: "Exercez vos droits RGPD : suppression, opposition, accès.",
    icon: "🔒",
    cta: "Exercer mes droits",
    systemPrompt:
      "Tu es un assistant qui rédige des demandes RGPD en français : droit d'accès, de rectification, à l'effacement (droit à l'oubli), d'opposition, de portabilité. Adresse la demande au DPO de l'organisme, rappelle l'article 15/17/21 du RGPD avec prudence, exige une réponse sous un mois, et mentionne la réclamation possible auprès de la CNIL en cas de silence. Reste factuel.",
    fields: [
      { name: "organisme", label: "Organisme concerné", placeholder: "Ex. réseau social, banque, site de vente…" },
      { name: "droits", label: "Ce que vous demandez", placeholder: "Ex. suppression de mon compte et de toutes mes données", type: "textarea" },
    ],
  },
];

export function getTool(slug: string): ConsumerTool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
