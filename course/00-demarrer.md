# 1. Installer Python et écrire son premier programme

## Runtime, interpreter and terminal

**Runtime** signifie « environnement d'exécution ». Il désigne le moment et l'environnement pendant lesquels Python démarre et exécute les instructions.

**Interpreter** signifie « interpréteur ». C'est le programme Python qui lit le code, vérifie son syntaxe, puis demande au système d'exécuter les opérations.

**Terminal** signifie « terminal ». C'est une interface texte qui lance `python`, installe des packages et affiche les sorties.

## Pourquoi apprendre Python ?

Un ordinateur ne comprend pas une phrase comme « calcule le chiffre d'affaires ». Il suit des instructions précisées dans un langage. Python est conçu pour rendre ces instructions lisibles par les humains.

Python peut servir à :

- lire un fichier Excel ou CSV ;
- nettoyer des valeurs manquantes ;
- calculer une moyenne, une tendance ou une corrélation ;
- afficher un graphique ;
- entraîner un modèle de prédiction ;
- recevoir des données par une API HTTP.

## Les outils nécessaires

Trois outils suffisent pour démarrer :

1. **Python** exécute le code.
2. **Un terminal** lance les commandes.
3. **Un éditeur** facilite l'écriture et la lecture du code.

VS Code est adapté, mais tout éditeur textuel fonctionne.

## Vérifier Python

Dans un terminal :

```bash
python --version
```

Sur certains systèmes, la commande est `python3`.

## Exécuter son premier programme

Créer un fichier `hello.py` :

```python
print("Bonjour")
name = "Amina"
print("Bienvenue,", name)
```

Puis exécuter :

```bash
python hello.py
```

Le terminal affiche `Bienvenue, Amina`.

## Utiliser un environnement virtuel

Un environnement virtuel isole les packages d'un projet :

```bash
python -m venv .venv
```

Activer l'environnement :

- Windows : `.venv\Scripts\activate`
- macOS/Linux : `source .venv/bin/activate`

Installer un package :

```bash
python -m pip install numpy
```

## Python en ligne de commande et notebook

- Un fichier `.py` convient aux scripts et applications.
- Un notebook `.ipynb` convient aux expérimentations Data Science : il contient du code et des cellules exécutables.

Installer Jupyter ensuite :

```bash
python -m pip install jupyter
jupyter notebook
```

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

## Le chemin de travail

Python cherche les fichiers relatifs au dossier depuis lequel le programme est lancé. Il est donc important de connaître le dossier courant :

```python
from pathlib import Path

print(Path.cwd())
```

Avec un chemin absolu, le fichier peut être identifié depuis tout emplacement. Avec un chemin relatif, il est identifié depuis le dossier courant.

## Exercices

1. Vérifier que Python fonctionne.
2. Créer `profile.py` affichant votre prénom, votre ville et votre activité.
3. Ajouter une variable `project_name` et afficher une phrase complète.
4. Créer volontairement une erreur `NameError`, lire sa trace, puis corriger.

**Résultat attendu :** le terminal affiche trois informations sur trois lignes sans message d'erreur.
