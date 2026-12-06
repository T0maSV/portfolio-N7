# E-portfolio — Thomas VIALON

Élève ingénieur à l'**ENSEEIHT** (Toulouse INP, FISA Informatique et Télécommunications),
apprenti ingénieur IVVQ Télécom 4G/5G chez **Thales SIX GTS France**.

**Site : <https://t0masv.github.io/portfolio-N7/>**

Livrable du module CAM L3 FISA (ENSEEIHT, 2026–2027). Versions et historique : [CHANGELOG.md](CHANGELOG.md).

## Le portfolio

Six onglets, comme demandé par les consignes :

| Onglet | Contenu |
|---|---|
| **Welcome** | Photo, formation, poste d'apprenti, UVP |
| **Projects** | Études de cas rédigées selon la méthode du rapport court (Class 4) |
| **Career** | Parcours, LinkedIn, offre d'emploi visée, CV et lettre de motivation (EN et FR), entretiens My Job Glasses, elevator pitch |
| **Mobility** | Trois projets de mobilité internationale au sein du groupe Thales (dernière année, en période entreprise) |
| **Passions** | Ce que chaque passion dit de moi |
| **Civic Engagement** | Engagements réalisés et heures cumulées (objectif : 40 h sur le cycle ingénieur) |

Bilingue anglais / français, thème clair / sombre, adapté au mobile.
Aucun cookie, aucun traceur : la vidéo YouTube ne se charge qu'au clic.

## Organisation du code

Site statique en JavaScript natif (modules ES), sans framework ni dépendance, déployé sur GitHub Pages.

```
index.html, 404.html          coquille du site et page d'erreur
assets/
  data/                       contenu bilingue { en, fr } : profil, projets, carrière, mobilité, passions, engagement
  js/views/                   une vue par onglet (+ la fiche projet)
  js/ui/                      en-tête, fond hexagonal, carte du monde, lecteur de PDF, utilitaires
  js/i18n/translations.js     textes d'interface EN / FR
  css/                        tokens (couleurs clair / sombre), mise en page, composants, vues
  img/                        photos et figures
  docs/                       CV, lettres de motivation et offre d'emploi (PDF)
cv/                           sources HTML du CV et des lettres, rendues en PDF par render.swift
.github/workflows/pages.yml   déploiement automatique à chaque push sur main
```

Lancer en local (les modules ES ne fonctionnent pas en ouvrant le fichier directement) :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

## Consignes CAM L3 FISA — état au 6 décembre 2026

- [x] Six onglets : Welcome · Projects · Career · Mobility · Passions · Civic Engagement
- [x] Welcome : photo, ENSEEIHT et Thales SIX GTS France, poste d'apprenti
- [x] Projects : études de cas selon la méthode Class 4 ; spécialité visée, l'option de S9 (dans Career)
- [x] Career : offre d'emploi réelle, CV et lettre adaptés en anglais et en français
- [x] Career : profil LinkedIn à jour, lié depuis le portfolio
- [x] Career : deux entretiens My Job Glasses (1er et 4 décembre 2026)
- [ ] Career : elevator pitch vidéo, 3 min ± 30 s, en anglais (à venir)
- [x] Mobility : trois projets (destination, période, raisons, lien avec l'employeur)
- [x] Passions : photos et ce que chaque passion dit de moi
- [x] Civic Engagement : heures réalisées, objectif de 40 h
- [x] Même UVP dans le CV, la lettre, LinkedIn et le pitch
- [x] Confidentialité : aucune activité Thales décrite, seulement les compétences ; projet EDF anonymisé
