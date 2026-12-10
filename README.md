# Portfolio de Rotsy Evah Raveloson

Portfolio bilingue (français/anglais) réalisé avec Astro, TypeScript strict et Tailwind CSS. Le site est généré en statique et prévu pour Vercel.

## Prérequis

- Node.js `>=22.23.4`
- npm

## Installation et commandes

```sh
npm ci
copy .env.example .env
npm run dev
```

Le site français est servi sur `/fr/`, la version anglaise sur `/en/`. La racine redirige vers `/fr/`.

Commandes disponibles :

| Commande | Action |
| --- | --- |
| `npm run dev` | Démarre le serveur local Astro |
| `npm run check` | Vérifie les types et les composants Astro |
| `npm test` | Exécute les tests de cohérence bilingue |
| `npm run build` | Génère le site statique dans `dist/` |
| `npm run preview` | Prévisualise le build de production |

Après une modification, vérifier avec `npm run check`, `npm test` et `npm run build`.

## Modifier les contenus

Les contenus se trouvent dans `src/i18n/fr.ts` et `src/i18n/en.ts`. Les deux fichiers utilisent le contrat commun de `src/i18n/types.ts`; conserver les mêmes clés et les mêmes slugs de projets dans les deux langues. Les valeurs `TODO` signalent les informations ou fichiers qui restent à fournir; ne les remplacer qu’avec des éléments vérifiés et publiables.

Les composants partagés sont dans `src/components/`, le layout SEO dans `src/layouts/`, les styles dans `src/styles/` et les interactions dans `src/scripts/`.

## Ajouter un projet

1. Ajouter une entrée dans `projects` de `src/i18n/fr.ts`.
2. Ajouter la traduction avec le **même `slug` et les mêmes catégories** dans `src/i18n/en.ts`.
3. Renseigner contexte, besoin, rôle, solution, technologies et résultat. Laisser un `TODO` explicite si une information manque; ne pas publier de détails internes ou confidentiels.
4. Les pages de cas d’étude sont générées automatiquement sous `/fr/projets/<slug>/` et `/en/projects/<slug>/`.

Les tests vérifient l’alignement des slugs et catégories entre les langues.

## Formulaire Web3Forms

1. Créer/configurer un formulaire dans [Web3Forms](https://web3forms.com/) en utilisant l’adresse de réception `rotsyevahraveloson@gmail.com`.
2. Copier la clé d’accès fournie dans `.env` sous `PUBLIC_WEB3FORMS_KEY`.
3. Conserver cette variable dans les variables d’environnement de Vercel pour les environnements de prévisualisation et de production. La clé `PUBLIC_` est intégrée au JavaScript livré au navigateur, conformément au modèle Web3Forms.
4. Tester avec une soumission réelle et confirmer la réception dans la boîte email. Sans clé valide, le formulaire n’affiche pas de succès et propose un lien email de secours.

Le formulaire transmet nom, email, objet, message et consentement, et inclut un champ honeypot. Le traitement par le service est décrit dans la page de confidentialité; vérifier également les conditions de Web3Forms avant mise en production.

## URL canonique et SEO

Définir `SITE_URL` à la racine du fichier `.env` en local et dans les variables d’environnement Vercel, par exemple `https://votre-domaine.example`. Cette variable unique sert à Astro, au sitemap, aux URL canoniques, aux alternates et aux données structurées. Remplacer la valeur d’exemple par le domaine réellement utilisé avant le déploiement.

Le build génère `sitemap-index.xml` et `robots.txt`. L’image Open Graph fournie est `public/images/og-cover.svg` (1200 × 630); mettre à jour ses dimensions ou métadonnées ensemble si elle est remplacée.

## Déploiement sur Vercel

1. Importer le dépôt dans Vercel et garder le framework preset Astro.
2. Configurer `SITE_URL` avec l’URL publique réelle et `PUBLIC_WEB3FORMS_KEY` avec la clé Web3Forms.
3. Utiliser `npm ci` comme commande d’installation et `npm run build` comme commande de build. Astro produit le site statique dans `dist/`.
4. Après le déploiement, vérifier `/fr/`, `/en/`, une page de projet dans chaque langue, `/robots.txt` et `/sitemap-index.xml`. Soumettre une fois le formulaire de production et confirmer la réception email.

## Google Search Console

1. Ajouter et vérifier la propriété de domaine ou d’URL dans [Google Search Console](https://search.google.com/search-console/).
2. Après le déploiement, soumettre `https://votre-domaine.example/sitemap-index.xml`.
3. Contrôler l’inspection des URL `/fr/` et `/en/`, les URL canoniques et les erreurs d’indexation.

## Informations à compléter

- `resumeUrl` dans les deux fichiers de langue et le fichier CV correspondant dans `public/cv/`.
- Portrait dans la section À propos.
- Dates exactes de l’expérience Lavanty.online.
- Technologies, visuels et résultats publiables des projets, avec vérification de leur caractère non confidentiel.
