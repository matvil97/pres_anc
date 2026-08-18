# Site ANC — Réunion Fondatrice du 22 août 2026

Site statique (HTML/CSS/JS pur, sans build, sans dépendances) — prêt à ouvrir
dans VS Code et à continuer avec Claude Code.

## Structure

```
index.html               → page d'accueil
presentation.html        → diaporama (type "site diaporama")
equipe.html              → 15 membres fondateurs + fiches de poste
assets/css/style.css     → tout le design (design system, couleurs, typo)
assets/js/data.js        → CONTENU : membres, fiches de poste, piliers,
                            valeurs, verrous juridiques, feuille de route,
                            questions d'alignement, ordre du jour...
assets/js/slides.js      → CONTENU : la séquence des slides du diaporama
assets/js/presentation.js→ moteur du diaporama (rendu + navigation)
assets/js/equipe.js      → moteur de la page équipe (rendu + panneau détail)
```

## Pour éditer le contenu

Tout le texte vit dans **`assets/js/data.js`** et **`assets/js/slides.js`**.
Aucune autre logique à toucher pour changer un texte, ajouter un membre ou
une fiche de poste.

- Ajouter un membre fondateur → tableau `MEMBERS` dans `data.js`
- Ajouter/modifier une fiche de poste → tableau `FICHES` dans `data.js`
- Ajouter/modifier/réordonner une slide → tableau `SLIDES` dans `slides.js`

Le mot de bienvenue intégral de la Présidente Fondatrice (Point 01) et les
deux temps de prière (Point 00 et la prière finale) ne sont volontairement
pas retranscrits : seuls des slides de transition les indiquent, conformément
à la demande initiale.

## Lancer en local

Aucune installation nécessaire. Deux options :

1. Ouvrir `index.html` directement dans un navigateur.
2. Ou, depuis ce dossier, lancer un petit serveur local (recommandé pour
   éviter les restrictions CORS de certains navigateurs) :
   ```bash
   python3 -m http.server 8000
   # puis ouvrir http://localhost:8000
   ```

## Navigation du diaporama

- Flèches ← → du clavier, ou barre d'espace
- Boutons ‹ › en bas de l'écran, ou points de navigation
- Swipe gauche/droite sur mobile
- `#3` dans l'URL saute directement à la slide 3 (utile pour un lien direct)

## Fiches de poste

Cliquer sur une carte ouvre le détail complet (mission, responsabilités,
profil, compétences, conditions d'emploi, reporting). `equipe.html#cto`
ouvre directement la fiche correspondante.
