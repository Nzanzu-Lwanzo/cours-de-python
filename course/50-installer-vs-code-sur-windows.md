# Installer et préparer VS Code sous Windows

Ce guide t'accompagne de l'installation de VS Code jusqu'à l'exécution de
ton premier fichier Python depuis son terminal intégré. Il suppose que
Python est déjà installé ; sinon, suis d'abord le [guide d'installation de
Python](49-installer-python-sur-windows.md).

## Objectifs

À la fin, tu sauras installer VS Code, ajouter son extension Python, ouvrir
un dossier de travail, sélectionner un interpréteur et lancer un fichier
`.py`.

## Installer VS Code

1. Ouvre le [site officiel de Visual Studio
   Code](https://code.visualstudio.com/).
2. Télécharge l'installateur pour ton système. Ce guide détaille Windows ;
   le site propose aussi des versions pour macOS et Linux.
3. Ouvre l'installateur et suis les étapes proposées. Tu peux garder les
   choix recommandés si tu ne sais pas encore quoi modifier.
4. Lance VS Code une fois l'installation terminée.

## Ajouter l'extension Python

Une **extension** est un complément qui ajoute des fonctions à VS Code.
L'extension Python de Microsoft aide à reconnaître le code, choisir une
installation de Python et lancer des fichiers. Elle ne contient pas
l'interpréteur Python : celui-ci doit être installé séparément.

1. Dans la barre latérale de VS Code, ouvre **Extensions** (l'icône en forme
   de blocs).
2. Recherche `Python`.
3. Choisis l'extension publiée par **Microsoft**, puis clique sur
   **Install**.

## Ouvrir un dossier de travail

Un **dossier de travail** est le dossier où tu ranges les fichiers liés à
tes exercices. Pour ce premier essai, crée un dossier nommé `mes_programmes`
dans un emplacement facile à retrouver.

1. Dans VS Code, choisis **File → Open Folder…** et sélectionne
   `mes_programmes`.
2. Si VS Code demande si tu fais confiance aux fichiers de ce dossier,
   choisis de lui faire confiance uniquement si tu l'as créé ou si tu sais
   d'où viennent ses fichiers. Cette question limite l'exécution de code
   provenant d'un dossier inconnu.
3. Dans l'explorateur de fichiers à gauche, crée un nouveau fichier nommé
   `hello.py`.
4. Écris le code suivant et enregistre le fichier avec **Ctrl+S** :

```python
print("Bonjour depuis VS Code !")
```

## Choisir l'interpréteur Python

Un **interpréteur** est le programme qui lit et exécute le code Python.
L'extension doit savoir quelle installation utiliser.

1. Ouvre la palette de commandes avec **Ctrl+Shift+P**.
2. Recherche et lance **Python: Select Interpreter**.
3. Choisis la version de Python que tu as installée. Si plusieurs versions
   sont proposées, choisis celle dont le numéro correspond à la sortie de
   `py --version` dans PowerShell.

Ce choix configure les fonctions Python de VS Code. Il n'installe pas une
nouvelle version de Python.

## Exécuter le fichier

Dans VS Code, ouvre **Terminal → New Terminal**. Le terminal apparaît dans
la partie inférieure de la fenêtre. Saisis :

```powershell
py hello.py
```

Le terminal doit être placé dans le dossier `mes_programmes`. `py` lance
Python et `hello.py` est le nom du fichier à exécuter. La sortie attendue
est :

```text
Bonjour depuis VS Code !
```

Tu peux aussi lancer le fichier avec le bouton d'exécution Python si VS
Code l'affiche. Pour apprendre les commandes, commence toutefois par
exécuter la commande dans le terminal.

## Problèmes fréquents

- **`hello.py` est introuvable** : le terminal n'est probablement pas dans
  le dossier qui contient le fichier. Ouvre le bon dossier dans VS Code ou
  change de dossier dans le terminal.
- **`py` n'est pas reconnu** : vérifie Python en suivant le [guide
  précédent](49-installer-python-sur-windows.md), puis ouvre un nouveau
  terminal.
- **La palette ne propose pas d'interpréteur** : vérifie que l'extension
  Python de Microsoft est installée et que Python est présent sur
  l'ordinateur.
- **Le fichier n'a pas le bon nom** : vérifie qu'il s'appelle bien
  `hello.py`, et non `hello.py.txt`. Dans l'Explorateur de fichiers, Windows
  peut masquer les extensions ; VS Code affiche le nom complet dans son
  onglet.

## Exercices

### Niveau 1 — Comprendre

Explique la différence entre VS Code et l'interpréteur Python.

### Niveau 2 — Appliquer

Remplace le message affiché par `Mon premier fichier Python fonctionne.`
Enregistre et relance le fichier.

### Niveau 3 — Résoudre

Crée `profile.py` dans le même dossier. Fais afficher ton prénom, ta ville
et une activité sur trois lignes, puis exécute-le avec `py profile.py`.

**Résultat attendu :** `hello.py` affiche le nouveau message et
`profile.py` affiche trois lignes depuis le terminal.

## Étape suivante

Retourne à [Commencer avec Python](00-demarrer.md) pour poursuivre le cours
avec les variables et les premières notions du langage.
