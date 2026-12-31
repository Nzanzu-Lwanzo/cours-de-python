# 1. Installer Python et écrire son premier programme

Avant d'aller plus loin, voici quelques concepts importants qu'il faudrait comprendre.

## a. Runtime

**Runtime** signifie « environnement d'exécution ». Il désigne le moment pendant lequel et l'environnement dans lequel Python démarre et exécute les instructions.

## b. Interpreter

**Interpreter** signifie « interpréteur ». Le processeur exécute des instructions machine, pas directement le texte Python. L'interpréteur est le programme qui fait le lien entre le code Python écrit par une personne et son exécution par l'ordinateur.

Dans l'implémentation Python la plus répandue, CPython, le texte du programme est d'abord transformé en **bytecode** (instructions intermédiaires). La machine virtuelle Python exécute ensuite ce bytecode. Il ne faut donc pas imaginer que chaque ligne Python est simplement traduite directement en une suite de 0 et de 1.

Une comparaison : le code Python est une recette lisible ; l'interpréteur la lit, vérifie ses étapes et les fait exécuter. Comme toute comparaison, elle a ses limites : l'interpréteur effectue aussi des vérifications et peut signaler une erreur.

Par exemple, une faute dans la structure du code peut provoquer `SyntaxError`. Si le code est valide mais utilise une variable inexistante, Python peut commencer à l'exécuter puis signaler `NameError`.

## c. Terminal

**Terminal** signifie « terminal ». C'est une application où l'on écrit des commandes sous forme de texte. On y lance Python, on exécute un fichier, on installe des packages et on lit les messages du programme.

Le terminal n'est pas Python lui-même : c'est un outil pour demander au système d'exploitation de lancer Python ou une autre commande.

### Ouvrir un terminal sous Windows

1. Ouvrir le menu **Démarrer**, chercher **PowerShell** ou **Terminal**, puis ouvrir l'application.
2. Dans VS Code, ouvrir le menu **Terminal → New Terminal**.
3. Raccourci VS Code : **Ctrl+`** (Ctrl et la touche accent grave, souvent située sous Échap).

### Ouvrir un terminal sous macOS ou Linux

- macOS : ouvrir **Terminal** depuis Spotlight ou **Applications → Utilitaires**.
- Linux : chercher **Terminal** dans le menu des applications ; **Ctrl+Alt+T** fonctionne sur beaucoup de distributions.
- Dans VS Code, **Terminal → New Terminal** fonctionne également.

Le terminal affiche une invite avant le curseur. Taper la commande après cette invite et appuyer sur **Entrée**. Ne pas recopier le symbole `$` ou `>` que certains tutoriels utilisent pour représenter l'invite.

## Pourquoi apprendre Python ?

Pour vous qui souhaitez apprendre la Data Science et l'IA, Python peut servir à :

- lire un fichier Excel ou CSV ;
- nettoyer des valeurs manquantes ;
- calculer une moyenne, une tendance ou une corrélation ;
- afficher un graphique ;
- entraîner un modèle de prédiction ;
- recevoir des données par une API HTTP.

## Les outils nécessaires

Trois outils suffisent pour démarrer :

1. **Python** fournit l'interpréteur qui exécute les programmes.
2. **Un terminal** permet de lancer Python et de voir les messages affichés.
3. **Un éditeur de code** facilite l'écriture et la lecture des fichiers Python. Nous utiliserons **VS Code**.

Ces outils ont des rôles différents : VS Code sert à écrire le fichier, le terminal sert à lancer une commande, et Python exécute le fichier.

## Installer Python

### Windows

1. Ouvrir la page officielle [python.org/downloads/windows](https://www.python.org/downloads/windows/).
2. Télécharger une version stable de Python 3 pour Windows.
3. Ouvrir le fichier téléchargé.
4. Dans la première fenêtre de l'installateur, cocher **Add python.exe to PATH** si l'option est proposée.
5. Cliquer sur **Install Now**, attendre la fin de l'installation, puis fermer l'installateur.
6. Fermer et rouvrir le terminal pour qu'il détecte la nouvelle installation.
7. Vérifier Python :

```powershell
py --version
```

Le lanceur `py` est fourni par l'installateur officiel Windows. Si la commande n'est pas reconnue, rouvrir le terminal ; si le problème persiste, relancer l'installateur et vérifier que Python est bien installé.

### macOS

Télécharger l'installateur depuis [python.org/downloads/macos](https://www.python.org/downloads/macos/), l'ouvrir et suivre les étapes. Puis vérifier dans Terminal :

```bash
python3 --version
```

### Linux

Vérifier d'abord si Python est déjà installé :

```bash
python3 --version
```

Si Python ou le module `venv` manque, utiliser le gestionnaire de paquets de la distribution. Par exemple, sur Ubuntu et Debian :

```bash
sudo apt update
sudo apt install python3 python3-venv python3-pip
```

Ne lancer cette installation que si Python ou `venv` n'est pas déjà disponible.

## Installer VS Code

1. Ouvrir le site officiel [code.visualstudio.com](https://code.visualstudio.com/).
2. Télécharger l'installateur pour Windows, macOS ou Linux.
3. Lancer l'installateur et suivre les étapes recommandées.
4. Ouvrir VS Code.
5. Ouvrir l'onglet **Extensions** dans la barre latérale.
6. Chercher **Python** et installer l'extension publiée par **Microsoft**.

L'extension apporte la coloration syntaxique, l'exécution et le choix d'interpréteur. Elle ne remplace pas l'installation de Python : Python doit être installé séparément.

## Préparer le dossier du programme

1. Dans VS Code, choisir **File → Open Folder** (Windows/Linux) ou **File → Open…** (macOS), puis ouvrir le dossier où ranger le cours.
2. Dans l'explorateur de fichiers VS Code, créer le fichier `hello.py`.
3. Pour ouvrir le terminal intégré, choisir **Terminal → New Terminal**. Le raccourci est **Ctrl+`** sous Windows/Linux et **Ctrl+`** ou **Cmd+J** selon la configuration VS Code sur macOS.
4. Dans ce terminal, vérifier que le dossier affiché est celui où se trouve `hello.py`.
5. Pour choisir l'interpréteur dans VS Code, ouvrir la palette avec **Ctrl+Shift+P** (Windows/Linux) ou **Cmd+Shift+P** (macOS), lancer **Python: Select Interpreter**, puis sélectionner l'installation Python voulue.

Le choix dans VS Code indique quel Python l'éditeur et son bouton d'exécution utiliseront. Il ne télécharge ni n'installe Python.

## Vérifier Python

Sous Windows :

```bash
py --version
```

Sous macOS/Linux :

```bash
python3 --version
```

La sortie doit indiquer une version Python, par exemple `Python 3.12.2`. Le numéro exact peut différer.

## Exécuter son premier programme

Créer un fichier `hello.py` et coller le contenu suivant dedans :

```python
print("Bonjour")
name = "Amina"
print("Bienvenue,", name)
```

Puis exécuter dans le terminal, selon le système :

```powershell
py hello.py
```

```bash
python3 hello.py
```

La première commande convient à Windows ; la seconde à macOS et Linux. Sur certaines installations, `python hello.py` fonctionne également.

Le programme exécute ses lignes dans l'ordre :

1. `print("Bonjour")` affiche le texte `Bonjour`.
2. `name = "Amina"` associe le texte `"Amina"` au nom `name`.
3. `print("Bienvenue,", name)` affiche le texte puis la valeur de `name`.

Sortie attendue :

```text
Bonjour
Bienvenue, Amina
```

La commande `python` lance l'interpréteur, et `hello.py` lui indique quel fichier exécuter.

## Choisir Python dans VS Code

Si l'extension Python est installée, ouvrir la palette de commandes (**Ctrl+Shift+P** sous Windows/Linux ou **Cmd+Shift+P** sous macOS), lancer **Python: Select Interpreter**, puis choisir la version installée.

Si plusieurs versions existent, cette sélection indique à VS Code laquelle utiliser pour ses fonctions Python. Elle peut différer de la commande d'un terminal déjà ouvert ; ouvrir un nouveau terminal si nécessaire.

## Environnements virtuels

Un **virtual environment** (« environnement virtuel ») isole les packages d'un projet. Sa création, son activation sous Windows/macOS/Linux et son utilisation sont expliquées dans [Méthode de projet](26-methode-projet.md#environnement-virtuel-virtual-environment).

## Script Python et notebook Jupyter

- **Python script** : un fichier `.py` exécute ses instructions dans l'ordre. Il est pratique pour les scripts et applications.
- **Jupyter notebook** : un fichier `.ipynb` contient des cellules de code et de texte. On peut exécuter les cellules séparément, ce qui facilite l'exploration de données.

Un notebook ne remplace pas les bases de Python : les mêmes variables, conditions, boucles et fonctions s'y appliquent. Jupyter et les packages seront installés dans l'environnement virtuel du projet quand ils seront nécessaires.

## En cas de problème

- **`py` n'est pas reconnu sous Windows** : rouvrir le terminal ; si le problème persiste, vérifier l'installation de Python depuis l'installateur officiel.
- **`python3` n'est pas reconnu sur macOS/Linux** : vérifier que Python est installé avec la méthode officielle du système.
- **VS Code ne trouve pas Python** : lancer **Python: Select Interpreter** et choisir l'interpréteur installé.
- **`hello.py` est introuvable** : vérifier que le terminal se trouve dans le dossier contenant le fichier. Ouvrir ce dossier dans VS Code peut simplifier cela.
- **Le programme semble bloqué** : il peut attendre une saisie. Pour interrompre un programme en cours, appuyer sur **Ctrl+C** dans le terminal.

## Lire une erreur

Python indique le type d'erreur, sa ligne et souvent sa cause. Commencer par lire la dernière ligne, puis vérifier l'indentation et le nom utilisé.

```python
print(age)  # NameError si age n'a pas été créé
```

## Lire une trace d'erreur

Une trace d'erreur part souvent du programme appelé, puis montre les fonctions traversées.

Prenons :

```python
quantity = "deux"
print(quantity * 3)
```

Ce code ne calcule pas une opération numérique : Python répète la chaîne `"deux"` et affiche `deuxdeuxdeux`. Pour effectuer une conversion :

```python
quantity = int("2")
print(quantity * 3)
```

La dernière ligne de la trace donne généralement le type d'erreur :

- `SyntaxError` : le code viole la syntaxe ;
- `NameError` : un nom n'a pas été créé ;
- `TypeError` : des types incompatibles sont utilisés ensemble ;
- `ValueError` : une valeur ne peut pas être convertie ;
- `FileNotFoundError` : le chemin demandé n'existe pas.

## Exercices

1. Vérifier la version de Python dans le terminal.
2. Installer l'extension Python de Microsoft dans VS Code.
3. Créer puis exécuter `hello.py`.
4. Créer `profile.py` affichant votre prénom, votre ville et votre activité.
5. Ajouter une variable `project_name` et afficher une phrase complète.
6. Créer volontairement une erreur `NameError`, lire sa trace, puis corriger le nom.

**Résultat attendu :** le terminal affiche une version Python, `hello.py` affiche `Bonjour` puis `Bienvenue, Amina`, et `profile.py` affiche trois informations sur trois lignes sans erreur après correction.
