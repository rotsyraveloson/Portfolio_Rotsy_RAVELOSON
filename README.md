# Portfolio de Rotsy Evah Raveloson

Portfolio bilingue (français/anglais) réalisé avec Astro, TypeScript strict et Tailwind CSS. Le site est généré en statique et déployé sur GitHub Pages.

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

1. Créer/configurer un formulaire dans [Web3Forms](https://web3forms.com/) avec l’adresse de réception `rotsyevahraveloson@gmail.com` et l’URL `https://rotsyraveloson.github.io/`.
2. Copier la clé d’accès fournie dans `.env` sous `PUBLIC_WEB3FORMS_KEY`.
3. Pour GitHub Pages, ajouter cette clé dans **Settings → Secrets and variables → Actions** sous le nom `PUBLIC_WEB3FORMS_KEY`. Le workflow la fournit au build. La clé `PUBLIC_` est intégrée au JavaScript livré au navigateur, conformément au modèle Web3Forms.
4. Tester avec une soumission réelle et confirmer la réception dans la boîte email. Sans clé valide, le formulaire n’affiche pas de succès et propose un lien email de secours.

Le formulaire transmet nom, email, objet, message et consentement, et inclut un champ honeypot. Le traitement par le service est décrit dans la page de confidentialité; vérifier également les conditions de Web3Forms avant mise en production.

## URL canonique et SEO

`SITE_URL` est l’origine du site, ici `https://rotsyraveloson.github.io`. Pour le site utilisateur GitHub Pages, `PAGES_BASE` vaut `/`; le workflow configure ces deux valeurs. Elles servent à Astro, au sitemap, aux URL canoniques, aux alternates et aux données structurées.

Le build génère `sitemap-index.xml` et `robots.txt`. L’image Open Graph fournie est `public/images/og-cover.svg` (1200 × 630); mettre à jour ses dimensions ou métadonnées ensemble si elle est remplacée.

## Déploiement sur GitHub Pages

Le dépôt doit être public avec GitHub Free et s’appeler exactement `rotsyraveloson.github.io`. Le workflow `.github/workflows/deploy.yml` vérifie le projet, construit le site et le publie après chaque push sur `main`. L’adresse du site est `https://rotsyraveloson.github.io/`.

### Préparer le dépôt

1. Sur GitHub, ouvrir **Settings → General**, remplacer le nom du dépôt par `rotsyraveloson.github.io`, puis enregistrer. Ce nom exact est nécessaire pour publier un site utilisateur à la racine de `https://rotsyraveloson.github.io/`.
2. Dans le dépôt local, mettre à jour l’adresse du dépôt distant après le renommage :

   ```sh
   git remote set-url origin https://github.com/rotsyraveloson/rotsyraveloson.github.io.git
   git remote -v
   ```

3. Enregistrer et pousser les changements sur une branche de travail. Ajouter uniquement les fichiers concernés; éviter `git add .` pour ne pas inclure des fichiers locaux ou des artefacts de validation.
4. Sur GitHub, ouvrir une Pull Request de la branche de travail vers `main`, vérifier les fichiers proposés, puis fusionner la PR. Le workflow automatique se déclenche après le push sur `main`, pas simplement à l’ouverture de la PR.

### Configurer et vérifier la publication

1. Dans **Settings → Pages**, choisir **GitHub Actions** comme source de publication.
2. Dans **Settings → Secrets and variables → Actions**, créer le secret `PUBLIC_WEB3FORMS_KEY` avec la clé Web3Forms.
3. Après la fusion dans `main`, ouvrir l’onglet **Actions** et vérifier que le workflow **Deploy to GitHub Pages** réussit.
4. Vérifier les pages `/fr/`, `/en/`, une étude de cas dans chaque langue, `/robots.txt` et `/sitemap-index.xml` à l’adresse `https://rotsyraveloson.github.io/`.
5. Envoyer un message de test depuis le formulaire et confirmer sa réception. Le build réussi ne garantit pas à lui seul que Web3Forms a bien envoyé l’e-mail.

## Google Search Console

1. Ajouter et vérifier la propriété de domaine ou d’URL dans [Google Search Console](https://search.google.com/search-console/).
2. Après le déploiement, soumettre `https://rotsyraveloson.github.io/sitemap-index.xml`.
3. Contrôler l’inspection des URL `/fr/` et `/en/`, les URL canoniques et les erreurs d’indexation.

## Checklist de première publication

- [ ] Renommer le dépôt en `rotsyraveloson.github.io` et vérifier son URL distante.
- [ ] Configurer **GitHub Actions** comme source dans **Settings → Pages**.
- [ ] Ajouter le secret Actions `PUBLIC_WEB3FORMS_KEY`.
- [ ] Fusionner la Pull Request dans `main` et vérifier la réussite du workflow.
- [ ] Tester les pages publiées et confirmer la réception d’un message du formulaire.
