# Maison Velours — boutique éphémère de la Saint-Valentin

Site statique, sans serveur ni compilation : il s'héberge tel quel sur GitHub Pages.

| Fichier | Rôle |
|---|---|
| `config.js` | **Le seul fichier à modifier** : liens Stripe, dates, e-mail, codes du jeu |
| `index.html` + `main.js` | Boutique : page d'âge, coffret 3D, quiz, carte personnalisée, FAQ |
| `jeu.html` + `jeu.js` | Le jeu à deux (QR dans le coffret). Les textes des cartes sont en haut de `jeu.js` |
| `merci.html` | Page affichée après le paiement |
| `cgv.html`, `mentions.html` | Pages légales : compléter les passages surlignés |

## Tester en local
    cd ~/Developer/maison-velours && python3 -m http.server 8765
puis ouvrir http://localhost:8765

## Brancher Stripe (Payment Links)
1. Stripe → Catalogue de produits : créer les 3 produits (Découverte 34 €, Coquin 69 €, Éros 129 €).
2. Pour chacun : **Créer un lien de paiement**, avec :
   - Collecter l'adresse de livraison (France), le téléphone
   - Champs personnalisés : « Prénom sur la carte » (texte, facultatif) et « Message pour la carte » (texte, facultatif, 255 caractères)
   - Après le paiement : **rediriger** vers `https://<adresse-du-site>/merci.html`
   - Optionnel : limiter le nombre de ventes, autoriser les codes promo
3. Coller les 3 liens dans `config.js` → `packs.*.stripe`.
4. Stripe → Paramètres → Informations publiques : mettre un **libellé de relevé bancaire neutre** (ex. « MV BOUTIQUE »).

⚠️ Stripe encadre la vente de produits pour adultes : vérifier que l'activité est acceptée sur le compte avant le lancement.

## Le jeu
- Le QR de chaque coffret pointe vers `https://<adresse-du-site>/jeu.html?code=CODE`.
- Codes dans `config.js` : `VELOURS-DOUX` (Découverte : niveaux Doux et Sensuel), `VELOURS-FEU` (Coquin : jusqu'à Brûlant), `VELOURS-EROS` (Éros : tout, avec le mode Télécommande).
- Démo publique : `jeu.html?demo=1` (5 tours, niveau Doux).

## Calendrier
Fin des précommandes le 7/02/2027 à 23 h 59 : après cette date, les boutons passent automatiquement sur « Épuisé ».
