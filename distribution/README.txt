OndeLab — Présentation de diffraction de la lumière

Le sous-dossier web/ contient le site compilé et embarque ses ressources. Le lanceur héberge le site directement : aucun Node.js, npm, serveur web ou runtime .NET n’est nécessaire sur le PC cible. Il choisit un port libre entre 5173 et 5272, ouvre le navigateur par défaut et reste actif jusqu’à sa fermeture. Un verrou empêche le démarrage d’une seconde instance.

Création de l’exécutable (Windows 10/11 x64) :
1. Sur un PC Windows de préparation, installez le SDK .NET 8 (ce prérequis ne concerne pas les PC de destination).
2. Double-cliquez sur Construire_Lanceur_Windows.bat.
3. Après la compilation, vérifiez la présence de Lancer_Presentation.exe à la racine de ce dossier.
4. Copiez l’intégralité du dossier distribution sur le PC de destination et double-cliquez sur Lancer_Presentation.exe.

Aucun terminal ni installation de dépendances n’est requis sur le PC de destination. Gardez la fenêtre de lancement ouverte pendant la présentation ; fermez-la pour arrêter le serveur proprement. Si le navigateur ne s’ouvre pas, utilisez l’adresse affichée dans la fenêtre. En cas de blocage, autorisez l’application sur le réseau privé dans le pare-feu Windows.

Note de fabrication : l’environnement de travail actuel est Linux et ne permet pas de produire ni de tester directement un exécutable Windows. Le code source C# autonome et le script de publication Windows sont fournis dans launcher-src/ et Construire_Lanceur_Windows.bat. L’exécutable doit être compilé selon les étapes ci-dessus sur Windows.
