---
title: Clairtemps
italicTitle: temps
status: terminé
date: 2025-06-01
type: Universitaire
categories: [Web, API, UI/UX]
featured: true

role: "Service Symfony d'appels à l'API OpenWeatherMap, tests des requêtes sous Postman, puis composants Vue.js d'affichage de la météo."
context: "SAE401 · Développer pour le web · équipe de 3 · 30 h"

summary: "Application météo personnalisée en temps réel, avec prévisions horaires et sur 15 jours via l'API OpenWeatherMap."
goal: "Développer sous Symfony un service de prévisions météorologiques personnalisées, responsive ou exclusivement mobile, avec météo en temps réel, prévisions horaires et sur 15 jours."
outcome: "Application connectée à OpenWeatherMap : la météo d'une ville s'affiche en direct, par heure et sur 15 jours, au clic sur le bouton associé."
metrics:
    - value: "15 j"
      label: Prévisions affichées
    - value: "3"
      label: Vues météo (direct, horaire, 15 jours)

stack:
    [Symfony, API Platform, Vue.js, Bootstrap, Docker, OpenWeatherMap, Postman]
skills:
    - Intégration d'API tierce
    - Conception d'un service backend
    - Tests et partage de requêtes d'API
    - Développement de composants réactifs
    - Organisation du travail en équipe

steps:
    - title: Mise en place
      body: "Configuration du backend à deux : Symfony sous Docker et Vue.js en local, dans un même dépôt GitHub. Les tâches étaient listées dans GitHub Projects pour que chacune suive l'avancement."
    - title: Service d'appels à l'API
      body: "Création d'un service Symfony pour les appels à OpenWeatherMap. Chaque appel renvoie une réponse JSON exploitée dans Vue.js. Les requêtes étaient testées sous Postman et leurs URL partagées avec l'équipe."
    - title: Interface
      body: "Passage au frontend et développement de composants Vue.js affichant la météo d'une ville en direct, par heure et sur 15 jours, au clic sur le bouton associé."

choices:
    - title: Vue.js plutôt que Twig
      why: "Le site mise sur l'UI et l'UX : une technologie réactive nous a paru incontournable, malgré la difficulté supplémentaire qui nous a presque fait abandonner Vue.js."
      alternative: Twig
    - title: Des appels par coordonnées plutôt que par identifiant de ville
      why: "La recherche (Geocoding d'OpenWeather) renvoie une latitude et une longitude, pas l'identifiant de la ville : j'ai modifié les appels en conséquence."
      alternative: "Identifiant de ville, choisi au départ"
    - title: Passer du backend au frontend
      why: "À deux sur le backend, on ne pouvait pas avancer sans risquer de gros conflits."

learned: |-
    Ce projet m'a permis de découvrir une nouvelle manière de structurer une application avec Vue.js, tout en travaillant sur une architecture fullstack.

    J'ai aussi travaillé avec les contraintes d'une API externe : aucun forfait gratuit d'OpenWeatherMap ne donnait accès aux alertes ni au détail des prévisions (seule la température est fournie).

improve: "Un Symfony sous Docker et un Vue.js en local dans un même dépôt n'était peut-être pas la meilleure solution : l'installation s'est révélée plus compliquée que prévu."

cover: /images/clairtemps/cover.png
images:
    # Chemins à vérifier : ce sont les deux pièces jointes du portfolio universitaire

    - src: /images/clairtemps/service-api.png
      alt: Capture du service Symfony d'appel à l'API OpenWeatherMap
      caption: "Le service qui centralise les appels à OpenWeatherMap."
    - src: /images/clairtemps/composants.png
      alt: Capture des composants Vue.js d'affichage de la météo
      caption: "Les composants qui affichent la météo en direct, par heure et sur 15 jours."

links:
    # - label: Voir le site

    # href: https://clairtemps.lucie-freihaut.fr

    - label: Code du projet
      href: https://github.com/m4rguerite/sae401
---
