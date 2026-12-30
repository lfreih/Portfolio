---
title: Mix & Mess Inc.
status: terminé
date: 2026-03-01
type: Universitaire
categories: [Web, API, UI/UX]
featured: true

role: "Site web : architecture Symfony et API Platform, blog, classement des scores, créateur de cocktails, proposition de l'habillage arcade."
context: "SAE · équipe de 3 · 200 h"

summary: "Site Symfony connecté à un jeu de borne d'arcade : blog, classement des scores et créateur de cocktails."
goal: "Concevoir un site interconnecté à un jeu de borne d'arcade : présenter l'univers du jeu, documenter son développement via un blog, centraliser le classement des joueurs et offrir une fonctionnalité communiquant directement avec le jeu."
outcome: "Site livré et connecté au jeu : blog alimenté par YAML, classement filtrable par mode et par période, cocktails créés sur le site puis injectés dans les parties."
metrics:
    - value: "4"
      label: Classements (solo/duo × semaine/général)
    - value: "3"
      label: Sélecteurs synchronisés (verre, liquides, garnitures)
    - value: "4"
      label: Gabarits de pages harmonisés

stack: [Symfony, API Platform, Twig, JavaScript, Bootstrap]
skills:
    - Architecture d'applications interconnectées
    - Conception et consommation d'API REST
    - Modélisation de données
    - Manipulation du DOM
    - Cohérence visuelle et intégration

steps:
    - title: Architecture
      body: "Initialisation de l'environnement Symfony adossé à API Platform pour relier le site, la base de données et le jeu."
    - title: Blog dynamique
      body: "Une commande Symfony génère des données YAML, lues par une boucle Twig : les actualités (développement, graphisme, intégration) s'ajoutent sans modifier les vues."
    - title: Classement des scores
      body: "Modélisation de l'entité des scores et affichage des meilleurs résultats en onglets dynamiques, filtrés par mode (solo/duo) et par période (semaine/général)."
    - title: Créateur de cocktails
      body: "Formulaire JavaScript à carrousels synchronisés (forme du verre, strates liquides, garnitures) avec aperçu WYSIWYG en temps réel, puis envoi des données à l'API."
    - title: Habillage arcade
      body: "Intégration des gabarits (accueil, blog, scores, jeu) sous Bootstrap, avec des itérations sur les contrastes, les éléments graphiques et la disposition."

choices:
    - title: Un blog piloté par YAML
      why: "Publier une actualité ne demande aucune modification des vues ni du style."
    - title: Le cocktail comme pont entre le web et le jeu
      why: "Répondre à l'exigence d'interaction directe avec la borne : le joueur compose son cocktail sur le site, le jeu le reçoit via l'API."
    - title: Un site habillé en borne d'arcade
      why: "Renforcer la cohérence avec le jeu et plonger l'internaute dans l'ambiance dès son arrivée. Proposition validée par l'équipe."

learned: |-
    J'ai conçu une architecture où le web dialogue en continu avec un support externe via une API REST, et consolidé ma maîtrise de Symfony et d'API Platform, entre rigueur sur le traitement des données et créativité ergonomique.

    Bootstrap accélère l'intégration responsive mais montre ses limites pour un habillage très spécifique comme celui d'une borne d'arcade.

cover: /images/mix-mess-inc/cover.jpg
images:
    - src: /images/mix-mess-inc/accueil-desktop.jpg
      alt: Page d'accueil du site sur desktop
      caption: "La page d'accueil plonge le visiteur dans l'univers du jeu : synopsis, règles et avis de nos personnages clients."
    - src: /images/mix-mess-inc/scores-mobile.jpg
      alt: Page des meilleurs scores sur mobile
      caption: "Classement filtrable par mode et par période, entièrement responsive."
    - src: /images/mix-mess-inc/blog.jpg
      alt: Page du blog d'avancement du projet
      caption: "À chaque jalon, l'avancement du jeu, du graphisme et du site y était publié sans toucher aux vues."
    - src: /images/mix-mess-inc/inspiration-purple-place.jpg
      alt: Capture du jeu Purble Place
      caption: "Notre inspiration : Purble Place (Windows 7), où l'on assemble des couches pour livrer un gâteau."
    - src: /images/mix-mess-inc/cocktail-creator.jpg
      alt: Créateur de cocktails avec aperçu en temps réel
      caption: "Verre, couches de liquide et garniture se composent avec un aperçu fidèle (WYSIWYG)."
links:
    - label: Voir le site
      href: https://mix-mess-inc.lucie-freihaut.fr/
    - label: Code du site
      href: https://github.com/lfreih/sae501-website
    - label: Code du jeu
      href: https://github.com/m4rguerite/mix-mess-inc
---
