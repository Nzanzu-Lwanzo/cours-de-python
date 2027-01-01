# Installer VS Code sous Windows

1. Ouvrir le site officiel [code.visualstudio.com](https://code.visualstudio.com/).
2. Télécharger l'installateur pour Windows, macOS ou Linux.
3. Lancer l'installateur et suivre les étapes recommandées.
4. Ouvrir VS Code.
5. Ouvrir l'onglet **Extensions** dans la barre latérale.
6. Chercher **Python** et installer l'extension publiée par **Microsoft**.

Une **extension** est un petit complément qui ajoute des fonctions à VS Code. L'extension Python colore les mots du code, aide à lancer les fichiers et permet de choisir Python. Elle ne remplace pas l'installation de Python : Python doit être installé séparément.

## Préparer le dossier du programme

1. Dans VS Code, choisir **File → Open Folder** (Windows/Linux) ou **File → Open…** (macOS), puis ouvrir le dossier où ranger le cours.
2. Dans l'explorateur de fichiers VS Code, créer le fichier `hello.py`.
3. Pour ouvrir le terminal intégré, choisir **Terminal → New Terminal**. Le raccourci est **Ctrl+`** sous Windows/Linux et **Ctrl+`** ou **Cmd+J** selon la configuration VS Code sur macOS.
4. Dans ce terminal, vérifier que le dossier affiché est celui où se trouve `hello.py`.
5. Pour choisir l'interpréteur dans VS Code, ouvrir la palette avec **Ctrl+Shift+P** (Windows/Linux) ou **Cmd+Shift+P** (macOS), lancer **Python: Select Interpreter**, puis sélectionner l'installation Python voulue.

Le choix dans VS Code indique quel Python l'éditeur et son bouton d'exécution utiliseront. Un **interpreter** est le programme Python expliqué plus haut. Le choix ne télécharge ni n'installe Python.

## Choisir Python dans VS Code

Si l'extension Python est installée, ouvrir la palette de commandes (**Ctrl+Shift+P** sous Windows/Linux ou **Cmd+Shift+P** sous macOS), lancer **Python: Select Interpreter**, puis choisir la version installée.

Si plusieurs versions existent, cette sélection indique à VS Code laquelle utiliser pour ses fonctions Python. Elle peut différer de la commande d'un terminal déjà ouvert ; ouvrir un nouveau terminal si nécessaire.
