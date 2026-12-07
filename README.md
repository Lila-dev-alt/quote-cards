# 🍫📚 Quote Cards — Chocolat & Livre

Générateur de visuels Instagram aux couleurs de la chaîne **@chocolat_et_livres** : fond chocolat ou galaxy, titre manuscrit avec ligne dorée, doodles (étoiles, lunes, cœurs, fleurs) et watermark intégré.

## Cartes disponibles

- 📖 **Lecture du moment** — couverture centrale encadrée d'or, tags de genres autour (Mystères, Surnaturel, Cosy…), titre, auteur et barre de progression (page X sur Y)
- 🔮 **Futures lectures (PAL)** — grille de 2 à 6 couvertures (3+2, 3+3, 2×2…) avec titres et auteurs, étoiles dorées entre les rangées

## Utilisation

1. Ouvre `index.html` dans un navigateur (double-clic suffit)
2. Choisis le type de carte et le thème (🍫 Chocolat / 🌌 Galaxie)
3. Remplis les champs, importe la (les) couverture(s)
4. Clique **⬇️ Télécharger la carte (PNG)** — export en 1080×1350 (format post Instagram 4:5)

- Bouton **🎲 Mélanger le décor** : re-mélage aléatoire des étoiles et des petits éléments (lunes, cœurs, fleurs, étoiles dorées) du fond
- **Doodles ajustables** : glisse-les à la souris (ou au doigt) pour les placer exactement où tu veux, double-clic pour supprimer, bouton pour en ajouter
- **Tags de genres déplaçables** : glisse chaque tag (Mystères, Cosy…) n'importe où sur la carte, double-clic pour le réaligner à sa place d'origine
- **🔍 Recherche automatique des couvertures** : tape le titre du livre, la couverture, l'auteur et le titre sont remplis via Open Library
- **Couleur d'accent au choix** : or, cuivre, lavande, rose ou sauge
- **🕘 Historique** : les 10 dernières cartes sont sauvegardées localement, rechargables en un clic
- Watermark « chocolat & livre » centré sous la barre de progression, personnalisable
- Tout se passe dans le navigateur, aucune image n'est envoyée sur un serveur.

## Police manuscrite

L'appli utilise **Dreaming Outloud Sans Alt**. Si elle est disponible en ligne elle est chargée automatiquement ; sinon une police manuscrite similaire (Caveat) prend le relais. Pour la police exacte : importe ton fichier `.ttf`/`.otf` de la police dans le champ prévu — elle sera utilisée dans les cartes immédiatement.

## Fichiers

| Fichier    | Rôle                                                        |
|------------|-------------------------------------------------------------|
| `index.html` | Interface (formulaires + aperçu live + export PNG)        |
| `cards.js`   | Moteur de rendu canvas (thèmes, doodles, grilles, textes) |
| `test.js`    | Tests unitaires (`node test.js`)                          |
