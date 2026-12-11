# Pilote 2.22 : Mes dépenses + voiture

Une seule appli, basée sur Mes dépenses 4.6. Le Cockpit devient la **vue voiture**.

- Réglages › 🚗 Véhicule : activer la vue voiture, modèle, électrique ou thermique, consommation, comparatif, étalement des gros frais, import CSV/Excel.
- Catégorie 🚗 Véhicule : formulaire adapté (Recharge/Plein, Entretien, Pneus, Assurance, Autres frais ; kWh × CHF/kWh = montant ; stations favorites ; étalement sur N mois).
- Accueil : onglets en haut 🏠 Tout / 🚗 Véhicule. Sur Tout, comparatif électrique/essence. Sur Véhicule : compteur, kWh, prix moyen, coût aux 100 km, stations.
- Saisie express et dictée : « Recharge Bevaix 45 kWh 13.50 » est reconnu.
- Stats : Tout / Véhicule. Historique : filtre Véhicule.
- Données : export JSON complet (dépenses + véhicule + copie brute de l'ancien Cockpit), copies automatiques sur le téléphone avec retour en arrière.
- Vue voiture désactivée : les frais du véhicule s'affichent dans Transport (sans être modifiés), et reviennent dans Véhicule à la réactivation.
- Gestes en trois zones : quart du haut = mois ; milieu = Tout ⇄ Véhicule (Historique : Mois/Année/Tout, Réglages : sous-onglets) ; quart du bas = pages. Pas depuis les bords (retour Android).
- Visite guidée en direct à la première ouverture : zone éclairée, main qui glisse pour de vrai, puis activation et réglage du suivi voiture champ par champ jusqu'à la première recharge. À rejouer dans Réglages › Données.
- Stats › Véhicule : comparatif cliquable, « Où va l'argent » par station, prix au kWh, classement des stations.
- Page Économies (appui sur le comparatif) : gain ou perte mois par mois face à l'essence, cumul, seuil de rentabilité, tableau détaillé.
- Météo animée en fond (position ou ville), réglages dans Apparence.
- OCR supprimé.

## Dépenses en euros
Touche « € » à côté du montant (ou écris « 20 € » dans la saisie rapide). Conversion en CHF au cours officiel du jour du paiement (week-end : dernier cours publié). Le montant en €, le cours et sa date sont gardés dans la dépense et dans les exports. Hors ligne, un cours provisoire est utilisé puis corrigé automatiquement.

## Partager l'application
Réglages › Données › Partager Pilote : lien ou QR code. Seule l'application est partagée.

## Données de l'ancien Cockpit
Au premier lancement, l'appli propose de les intégrer. Les doublons probables sont à valider avant la fusion.
L'ancien stockage du Cockpit n'est jamais modifié. Une copie complète est faite juste avant l'intégration.

## Mise en ligne
Remplace les fichiers du dépôt par ceux du zip (tout à la racine).
Les fichiers `depenses.html`, `cockpit.html`, `depenses-192.png` et `cockpit-192.png` de la version 1 ne servent plus : tu peux les supprimer.
À chaque nouvelle version : changer `CACHE` dans `sw.js`, `APP_VERSION` et `VERSION_NUM` dans `index.html`, et ajouter une entrée en tête de `JOURNAL`.
