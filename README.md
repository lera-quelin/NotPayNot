# VosDroits — L'IA qui se bat pour vous

Plateforme d'aide aux consommateurs inspirée du modèle DoNotPay : un assistant IA conversationnel
et des outils qui transforment votre litige en courrier prêt à envoyer.

> **Projet de démonstration.** VosDroits n'est pas un cabinet d'avocats et ne fournit pas de
> consultation juridique. Marque, textes et design sont originaux.

## Fonctionnalités

- **Landing page** : hero, bénéfices, catalogue d'outils, FAQ, tarifs.
- **Comptes utilisateurs** : inscription/connexion avec sessions signées (cookie httpOnly, scrypt).
- **Assistant IA conversationnel** : réponses en streaming, adaptées au droit français de la consommation.
- **6 outils de génération de courriers** : réclamation, annulation d'abonnement, contestation d'amende,
  litige bailleur/locataire, facture impayée, droits RGPD.
- **Historique de documents** : chaque courrier généré est sauvegardé et réutilisable.

## Démarrage

```bash
npm install
cp .env.example .env   # puis renseignez vos valeurs
npm run dev
```

Ouvrez http://localhost:3000, créez un compte, puis utilisez l'assistant ou un outil.

## Configuration

L'assistant et les outils utilisent une **API LLM compatible OpenAI** (`POST {LLM_BASE_URL}/chat/completions`
avec `Authorization: Bearer`). Variables d'environnement (voir `.env.example`) :

| Variable       | Rôle                                                        |
| -------------- | ----------------------------------------------------------- |
| `LLM_BASE_URL` | Base de l'API, ex. `https://api.mistral.ai/v1` ou autre fournisseur |
| `LLM_API_KEY`  | Clé API du fournisseur                                      |
| `LLM_MODEL`    | Nom du modèle, ex. `mistral-small-latest`                   |
| `AUTH_SECRET`  | Secret de signature des sessions (obligatoire en production) |

Sans configuration LLM, l'application fonctionne (auth, dashboard, historique) et affiche un
message invitant à compléter le `.env`.

## Stockage

V1 : stockage fichier JSON dans `.data/` (`users.json`, `letters.json`). Prévoir une base de
données (PostgreSQL + Prisma) avant toute mise en production.

## Limites connues

- Pas de paiement réel (les tarifs sont présentés mais rien n'est encaissé).
- Pas de vérification d'email ni de récupération de mot de passe.
- Le stockage JSON n'est pas adapté à plusieurs instances de serveur.
