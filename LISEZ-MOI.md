# Pilote 1.0.0 : Mes dépenses + Model Y Cockpit

Pilote réunit tes deux applis dans une seule PWA :

- **Accueil commun** : total du mois budgétaire (calculé avec ta date de salaire), répartition quotidien / voiture, projection de fin de mois, budgets, recharges, top catégories et graphique sur 6 mois.
- **Mes dépenses 4.6** et **Cockpit 14.2.0** sont intégrés tels quels, avec toutes leurs fonctions. On passe de l'un à l'autre avec le sélecteur en haut.
- **Actions rapides** : dépense, dictée, photo de quittance et recharge, directement depuis l'accueil.
- **Anti-doublons** : une recharge notée dans les deux applis n'est comptée qu'une seule fois.
- **Passerelle** : copie en un geste les frais du Cockpit dans Mes dépenses (catégorie Transport).
- **Sauvegarde complète** : un seul fichier JSON contient tout. « Restaurer » accepte aussi les anciens exports des deux applis et fusionne sans rien effacer.
- **Copies automatiques** : une copie par jour, plus une avant chaque opération sensible (les 20 dernières restent sur le téléphone).

## Tes données

Les clés de stockage n'ont pas changé (`depenses`, `budgets`, `myc_entries_final_v11`…).
Si Pilote est hébergé sur le même compte GitHub (nicobeso.github.io), il retrouve automatiquement les données de tes deux anciennes applis.
Garde les anciennes applis jusqu'à ce que tu aies vérifié que tout est là.

## Mise en ligne (GitHub Pages)

1. Crée un dépôt **Pilote** sur le compte Nicobeso.
2. Envoie tout le contenu du zip à la racine, **avec les dossiers `depenses/` et `cockpit/`** (Add file > Upload files, depuis un ordinateur : glisse-dépose le contenu du dossier).
3. Settings > Pages > Branch `main` / root.
4. Ouvre https://nicobeso.github.io/Pilote/ puis « Installer l'application ».

## Nouvelle version

Change `CACHE` dans `sw.js` (pilote-v2…) et `PILOTE_VERSION` dans `index.html`.
Pour mettre à jour un module : remplace `depenses/index.html` ou `cockpit/index.html`.
Les versions intégrées ont un petit « pont » en fin de script (`window.__pilote`) et n'enregistrent plus leur propre service worker.

Un module ouvert seul (`/Pilote/depenses/`) renvoie vers Pilote. Ajoute `?seul=1` pour l'afficher seul.
