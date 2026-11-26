---
title: Clairtemps
italicTitle: temps
date: Juin 2025
type: Projet universitaire
stack: [Symfony, Vue.js, Pinia]
tag: [Web, API, UI]
une: true
# websiteLink: https://clairtemps.lucie-freihaut.fr
githubLink: https://github.com/m4rguerite/sae401
cover: /images/clairtemps/cover.png
images:
  - src: /images/clairtemps/cover.png
    alt: Page d'accueil · desktop
  - src: /images/clairtemps/cover.png
    alt: Vue mobile
  - src: /images/clairtemps/cover.png
    alt: Page favoris
desc: App météo en temps réel avec prévisions horaires et 15 jours via API externe
goal: Développer une app météo personnalisé en temps réel et prévisions horaires et à 15 jours
metrics:
  - value: "3"
    label: Personnes
  - value: "15j"
    label: Prévisions
  - value: "30h"
    label: Projet
approach:
    # desc: Sur ce projet, j'ai principalement travaillé sur l'intégration des données météo et le développement frontend, tout en intervenant sur le backend Symfony.
  - num: "1"
    title: Intégration de l'API
    body: Développement d'un service Symfony pour communiquer avec l'API OpenWeatherMap
  - num: "2"
    title: Gestion des données
    body: Mise en place d'un store Pinia pour centraliser les données
  - num: "3"
    title: Développement de l'interface
    body: Conception des composants pour une navigation fluide
  - num: "4"
    title: Optimisation des requêtes
    body: Mise en cache pour limiter les appels à l'API
choices:
  - title: Vue.js plutôt que Twig
    content: Pour une interface plus interactive et fluide
  - title: Les limites de l'API météo
    content: Certaines dinnées manquantes avec notre accès
  - title: Centraliser avec Pinia
    content: Partager les données entres composants
  - title: Limiter les appels externes
    content: Grâce à un système de cache
learned: "Ce projet m'a permis de découvrir une nouvelle manière de structurer un application avec Vue.js et Pinia, tout en travaillant sur une architecture fullstack et les contraintes d'une API externe."
extras:
  - title: Pour aller plus loin
    content: Ce que j'aurai aimé faire différemment
---
