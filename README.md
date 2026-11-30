# Portfolio — Alma Blaise

Site codé avec [Astro](https://astro.build) à partir de la maquette Figma « CV and portfolio Alma 2024 » (page « Portfolio 2027 — Web »).
Mis en ligne automatiquement par Vercel à chaque modification sur GitHub.

## Où modifier quoi

| Je veux changer…                                  | Fichier                          |
|---------------------------------------------------|----------------------------------|
| Mail, LinkedIn, Instagram, Behance, CV            | `src/data/site.ts`               |
| Recommandations, outils, langues                  | `src/data/site.ts`               |
| Liste des projets (cartes, tags, ordre, masquer)  | `src/data/projects.ts`           |
| Textes et images des pages projets                | `src/data/caseStudies.ts`        |
| Parcours / CV de la page À propos                 | `src/data/cv.ts`                 |
| Couleurs, typos, arrondis (design tokens Figma)   | `src/styles/global.css`          |

Les images sont dans `public/images/`. Les textes entre [crochets] sont à compléter.

## En local (optionnel)

```
npm install
npm run dev
```
