---
title: Synk
status: terminé
date: 2026-03-01
type: Universitaire
categories: [Web, API, UI/UX]
featured: false

role: "Analyse des usages, conception des écrans et développement front complet sous Nuxt.js."
context: "Ressource WRA505D (développement front avancé) · API fournie par l'enseignant"

summary: "Application web de réseau social sous Nuxt.js, connectée à une API Platform avec authentification par jetons JWT."
goal: "Concevoir une application web complète de réseau social connectée à une API fournie, alliant robustesse fonctionnelle (gestion des états, appels API asynchrones, authentification) et expérience utilisateur fluide, responsive et accessible."
outcome: "Chaîne d'authentification complète (inscription, connexion par token, persistance, déconnexion), gestion du profil et intégration des canaux de messages."
metrics:
    - value: "4"
      label: Plateformes analysées
    - value: "2"
      label: Anomalies de l'API documentées et remontées

stack: [Nuxt.js, Vue.js, Tailwind CSS, Postman]
skills:
    - Authentification par jetons JWT
    - Gestion d'états et appels API asynchrones
    - Diagnostic d'API tierces
    - Conception ergonomique centrée utilisateur
    - Analyse concurrentielle

steps:
    - title: Analyse concurrentielle
      body: "Évaluation de l'ergonomie de Discord, Teams, Instagram et WhatsApp."
    - title: Esquisses et direction artistique
      body: "Esquisses des gabarits d'écrans, puis veille sur Pinterest déclinée avec Tailwind CSS."
    - title: Audit de l'API
      body: "Étude de la documentation et collection Postman pour tester chaque route et comprendre les données renvoyées par API Platform."
    - title: Développement
      body: "Expérimentation des flux de discussions pour prendre en main les requêtes sous Nuxt, puis authentification, profil et canaux de messages."
    - title: Diagnostic de l'API
      body: "Les tests sous Postman ont révélé une divergence entre la documentation et la route /register, et une boucle infinie à la mise à jour du profil. Les deux ont été documentées et remontées à l'enseignant."

choices:
    - title: Nuxt.js plutôt que Vue seul
      why: "Monter en compétences en exploitant le rendu hybride, l'auto-importation des composants et le routage natif."
      alternative: "Vue.js seul, dont j'avais déjà consolidé les bases"
    - title: Une architecture inspirée de WhatsApp
      why: "Lisibilité, navigation épurée et disposition efficace en colonnes (liste des canaux et fil de discussion)."
      alternative: "Discord, Teams, Instagram"
    - title: Sécuriser l'authentification en premier
      why: "Bâtir le profil et les canaux de messages sur une chaîne d'authentification fiable."

learned: |-
    J'ai appréhendé l'écosystème Nuxt.js en autonomie, affirmé ma rigueur dans le diagnostic d'API tierces et relié développement technique et conception ergonomique centrée utilisateur.

improve: "Vérifier tôt les capacités du serveur : la mémoire limitée de mon VPS universitaire a fait échouer la compilation et l'installation des dépendances Node.js, révélant les prérequis de dimensionnement d'une architecture Nuxt."

# cover: /images/synk/cover.jpg
# images:
#   - src: /images/synk/xxx.jpg
#     alt: ""
#     caption: ""
# links:
#   - label: Voir la démo vidéo
#     href: ""
---
