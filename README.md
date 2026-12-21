# OndeLab — Diffraction de la lumière · Groupe 2

Présentation autonome en français pour l’Université de Lomé — École Polytechnique de Lomé, licence fondamentale 2026-2027. Après installation, les images, polices, équations et tracés ne nécessitent pas de connexion Internet.

## Démarrage

1. Installer Node.js 22 LTS (22.12 ou ultérieur) avec npm.
2. Décompresser le projet. Ouvrir un terminal dans le dossier contenant `package.json`.
3. Exécuter `npm ci` pour installer les versions verrouillées (connexion requise à cette étape).
4. Exécuter `npm run dev`. Ouvrir l’adresse indiquée dans le terminal, généralement `http://localhost:5173/`. Garder le terminal ouvert. Utiliser Ctrl+C pour arrêter.
5. Ouvrir directement la page dans un navigateur récent. Appuyer sur **F** ou sur l’icône en haut à droite pour le plein écran. Échap pour en sortir. Dans un aperçu intégré qui interdit le plein écran, ouvrir l’URL dans un onglet séparé.

## Ajouter les photographies

Déposer les fichiers **dans `public/assets/portraits/`**, sans modifier le code. Utiliser les majuscules, tirets et soulignements indiqués. Pas d’accent dans les noms de fichiers. Exemple avec JPG :

```
ADJEMINI_Anouwardine.jpg
AFANGNIBO_Dieudonne_Marcel.jpg
AFANGNIDE_Ahouangboe_Alexis_Daryl.jpg
AGBEDIGNI_Mawuena_Joseph.jpg
AGBOGAN_Komlan_Marcel.jpg
AGNAVE_Mawusse_Jason.jpg
AKABA_Lydie_Eyram.jpg
AKAKPO-NUMADO_Manuely.jpg
```

Extensions reconnues : `.jpg`, `.jpeg`, `.png`, `.webp`, en minuscules ou entièrement en majuscules. Garder une seule version de chaque portrait. Recommandation : 900 × 1200 px, orientation correcte, visage centré dans le tiers supérieur. Le cadre 3:4 conserve les proportions et privilégie le haut de l’image, sans détection biométrique. Éviter les fichiers très lourds.

Recharger l’onglet après copie, puis ouvrir le sommaire et contrôler les vues 02 à 09. Vérifier les huit cadres ensemble en vue 10 (Espace pour suspendre le compte à rebours). Une silhouette signale un fichier absent, mal nommé ou illisible. Le navigateur peut indiquer des requêtes infructueuses lors de la recherche des extensions, sans image cassée à l’écran. Les mêmes photos servent aux relais et à la fin. Ne publier que des portraits autorisés : tout fichier du répertoire public est accessible aux visiteurs.

## Pendant l’exposé

- Flèches droite et gauche : avancer ou revenir. Les fiches individuelles et les vues scientifiques restent affichées jusqu’à votre commande.
- Espace : suspendre ou reprendre les animations et les séquences minutées. Les flèches permettent aussi de sauter une séquence. Si un curseur est actif, les flèches règlent sa valeur ; quitter le curseur avec Tab avant de naviguer.
- S, bouton Sommaire ou compteur : accès direct. Le sommaire suspend le chronomètre. Début / Fin : première / dernière vue. Raccourcis : aide.
- L’URL conserve le numéro, par exemple `http://localhost:5173/#14` pour commencer la théorie. La numérotation inclut ouverture, transitions et fin. La vue 10 présente le groupe pendant deux secondes puis décompte 3, 2, 1. La vue 13 et les deux relais durent cinq secondes chacun. L’exercice se fait ensuite à l’oral, sans diapositives.
- Favoriser le format paysage 16:9, zoom navigateur 100 %. Le réglage de réduction des animations du système est respecté.

## Structure et portée scientifique

- `src/deck.ts` : table des membres, noms normalisés, intervenants, progression et textes, équations en TeX, durées.
- `src/App.tsx` : portraits, séquences, lecteur, clavier, chronomètre, sommaire et plein écran.
- `src/Optics.tsx` : SVG animés, projections Canvas, modèles et commandes des expériences. `src/index.css` : thème et mouvements.
- `public/assets/illustrations/` : illustrations artistiques locales. Le prisme d’ouverture n’est pas un modèle de diffraction. Les montages SVG sont schématiques, non à l’échelle. Les intensités des figures 2D sont transformées pour rendre les lobes secondaires visibles ; les profils linéaires sont normalisés. Airy : série de Bessel puis asymptotique, coordonnées en rayons du premier zéro. Les raies spectrales sont représentées près d’un ordre par des profils locaux en sinc², sans défaut instrumental.
- `tests/presentation.spec.ts` : tests Chromium du parcours, de la chronologie et du choix des fichiers (noms simulés).

**Référence à vérifier avant l’exposé :** ni `1.pdf`, ni `2.pdf`, ni la capture de référence ne se trouvaient dans le projet initial. L’ordre et les notations suivent le cahier des charges fourni dans la conversation. Aucun contrôle page par page des PDF n’est donc revendiqué. Vérifier en priorité la définition de u et v, la normalisation de l’intensité des deux fentes, la classification des réseaux numériques et la convention du pas. Ici, sinc(x) = sin(x)/x, l’entraxe est p et la largeur d’une fente est 2a dans l’étude des fentes ; dans la section réseau seulement, la notation locale p = 2a désigne le pas. La résolution mN est donnée à ordre positif.

## Production et vérification

Exécuter `npx tsc --noEmit` puis `npm run build`. Démarrer `npm run preview` et ouvrir l’adresse indiquée (par défaut `http://localhost:4173/`). Héberger le dossier `dist/` en entier à la racine d’un serveur HTTP, pas seulement le fichier HTML ; ne pas double-cliquer sur index.html. Après ajout des photos, refaire la compilation et recopier `dist/`.

Pour les tests, laisser le serveur de prévisualisation actif sur le port 4173. Dans un deuxième terminal à la racine : `npx playwright install chromium` (sous Linux, si nécessaire, `npx playwright install --with-deps chromium`), puis `npx playwright test`. Les tests ne remplacent pas une répétition au vidéoprojecteur avec les vraies photos.