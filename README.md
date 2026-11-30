# Portfolio — Alma Blaise

Site codé avec [Astro](https://astro.build) à partir de la maquette Figma « CV and portfolio Alma 2024 » (page « Portfolio 2027 — Web »).
Mis en ligne automatiquement par Vercel à chaque modification sur GitHub.

## Où modifier quoi

| Je veux changer…                                  | Fichier                          |
|---------------------------------------------------|----------------------------------|
| Mail, LinkedIn, Instagram, Behance, CV            | `src/data/site.ts`               |
| Afficher les recommandations (`showTestimonials`) | `src/data/site.ts`               |
| Outils, langues, domaines d'expertise             | `src/data/site.ts`               |
| Textes de l'accueil, À propos, Mes projets        | `src/data/content.ts`            |
| Boutons, menus, textes communs                    | `src/i18n.ts`                    |
| Liste des projets (cartes, tags, ordre, masquer)  | `src/data/projects.ts`           |
| Textes, photos, domaines et outils des projets    | `src/data/caseStudies.ts`        |
| Parcours / CV de la page À propos                 | `src/data/cv.ts`                 |
| Couleurs, typos, arrondis (design tokens Figma)   | `src/styles/global.css`          |

Chaque texte existe en 4 langues : `fr`, `en`, `es`, `ca`. Adresses : `/` (français), `/en` (anglais), `/es` (espagnol), `/ca` (catalan).
Pour remettre AllRide ou Choregraphy en ligne : enlever `draft: true` dans `src/data/projects.ts`.
Favicons des projets : `public/images/favicons/<nom-du-projet>.png`. Favicon du site : `public/favicon.png`.
Les images sont dans `public/images/`. Les textes entre [crochets] sont à compléter.

## En local (optionnel)

```
npm install
npm run dev
```
