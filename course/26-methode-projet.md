# 15. Méthode de travail et projet final

## Project : organiser son travail

Un **project** (« projet ») est un dossier qui rassemble les fichiers nécessaires à une tâche. Imagine un cartable : les cahiers, feuilles et crayons sont rangés à des endroits prévus pour les retrouver facilement.

## Environnement virtuel (virtual environment)

Un **virtual environment**, souvent appelé **venv**, est un espace Python isolé associé à un projet. On y installe les bibliothèques nécessaires au projet sans modifier l'installation Python globale ni les bibliothèques des autres projets.

Par exemple, le projet A peut nécessiter une ancienne version de Pandas et le projet B une version récente. En créant un environnement différent pour chacun, leurs dépendances ne se mélangent pas.

### Créer l'environnement

Ouvrir un terminal dans le dossier du projet. Exécuter la commande adaptée au système :

```powershell
# Windows
py -m venv .venv
```

```bash
# macOS ou Linux
python3 -m venv .venv
```

`-m venv` demande à Python d'exécuter son module de création d'environnements virtuels. `.venv` est le nom du dossier qui sera créé. Le point initial est une convention qui rend souvent le dossier discret dans les explorateurs de fichiers.

Si `python3` n'existe pas sur Windows, utiliser `py`. Si `py` n'existe pas sur macOS/Linux, utiliser `python3`.

### Activer sous Windows

Dans **PowerShell** :

```powershell
.\.venv\Scripts\Activate.ps1
```

Dans **Command Prompt** (`cmd.exe`) :

```bat
.venv\Scripts\activate.bat
```

Si PowerShell refuse le script avec un message de stratégie d'exécution, utiliser la commande `activate.bat` dans `cmd.exe`. Ne modifiez pas une stratégie de sécurité sans comprendre sa portée.

### Activer sous macOS ou Linux

```bash
source .venv/bin/activate
```

`source` exécute le script d'activation dans le terminal courant. L'activation modifie principalement le chemin de recherche des commandes : `python` et `pip` pointent alors vers l'environnement du projet.

### Vérifier l'activation

L'invite du terminal affiche généralement `(.venv)` lorsqu'il est actif. On peut aussi demander sa version à Python :

```bash
python --version
```

Dans un environnement virtuel activé sous Windows, la commande `python` utilise elle aussi l'environnement. En dehors de l'environnement, `py --version` peut toujours appeler l'installation globale.

### Installer un package dans l'environnement

Après activation :

```bash
python -m pip install numpy pandas
```

Cette commande installe NumPy et Pandas dans le venv actif. `python -m pip` lance le gestionnaire `pip` associé précisément à l'interpréteur `python` utilisé. C'est plus fiable que `pip` seul lorsqu'il y a plusieurs installations Python.

Pour vérifier l'emplacement et la version d'un package :

```bash
python -m pip show numpy
```

Si l'environnement n'est pas activé, l'installation peut aller dans un autre Python. C'est pourquoi il faut vérifier l'invite `(.venv)` et utiliser `python -m pip`.

Chaque fois qu'un nouveau terminal est ouvert, il faut généralement réactiver l'environnement dans ce terminal.

### Désactiver l'environnement

```bash
deactivate
```

Cette commande désactive le venv dans le terminal courant. Elle ne supprime pas le dossier `.venv` et ne désinstalle pas ses packages.

### Exclure le venv de Git

`.venv` contient l'interpréteur ou des liens vers celui-ci, des scripts et des bibliothèques installées. Il dépend de l'ordinateur et du système. On ne l'envoie donc généralement pas dans le dépôt Git.

Ajouter cette ligne dans `.gitignore` :

```gitignore
.venv/
```

Git ignorera alors ce dossier. Chaque personne créera son propre environnement à partir des dépendances documentées.

### Partager les dépendances

Avec le venv activé, enregistrer les packages installés :

```bash
python -m pip freeze > requirements.txt
```

`pip freeze` affiche les packages avec leurs versions. Le signe `>` enregistre cette sortie dans le fichier `requirements.txt`.

Une autre personne peut créer et activer son environnement, puis installer les mêmes dépendances :

```bash
python -m pip install -r requirements.txt
```

L'option `-r` demande à `pip` de lire la liste depuis un fichier. Il est important d'activer le venv avant cette commande pour installer les packages au bon endroit.

## Démarrer un projet proprement

Structure possible :

```text
project/
  .venv/
  main.py
  data/
  notebooks/
  tests/
  requirements.txt
```

Enregistrer les versions exactes des packages installés dans l'environnement actif :

```bash
python -m pip freeze > requirements.txt
```

Pour un projet partageable, ne pas envoyer le dossier `.venv`. Envoyer plutôt `requirements.txt` et expliquer dans `README.md` comment créer et activer l'environnement, installer les dépendances et lancer le projet.

## Cycle d'un projet Data Science

1. définir la question ;
2. identifier les données disponibles ;
3. vérifier leur qualité ;
4. explorer ;
5. nettoyer ;
6. créer des features ;
7. sélectionner un modèle ;
8. mesurer ;
9. documenter ;
10. exposer ou partager.

## Déboguer avec méthode

- reproduire l'erreur ;
- lire le dernier message ;
- vérifier les types ;
- afficher les formes, valeurs ou exceptions utiles ;
- tester une petite partie isolée ;
- corriger la cause, puis relancer.

## Inspecter rapidement

```python
print(type(values))
print(values.shape)
print(values.head())
print(values.isna().sum())
```

## Git, sans les détails avancés

Git conserve l'historique des modifications :

```bash
git init
git add .
git commit -m "Initial project"
```

Ne pas versionner `.venv/`, les fichiers contenant des secrets ou les grosses données brutes.

## Projet final : prédire les ventes

Créer une application complète :

1. charger un CSV de ventes ;
2. nettoyer les valeurs numériques ;
3. créer `revenue = quantity * price` ;
4. produire deux graphiques ;
5. calculer les statistiques ;
6. entraîner une régression linéaire ;
7. afficher les performances ;
8. créer une API `/predict` avec FastAPI ;
9. fournir un README d'installation.

## Exercices

1. Organiser les fichiers du projet.
2. Créer un environnement virtuel et l'activer.
3. Installer un package dans le venv puis vérifier son emplacement avec `python -m pip show`.
4. Ajouter `.venv/` au fichier `.gitignore`.
5. Générer `requirements.txt` et réinstaller ses dépendances.
6. Ajouter au moins un test sur une fonction de calcul.
7. Vérifier un cas normal et un cas avec données invalides.

**Résultat attendu :** le projet possède un venv activable, ses dépendances sont enregistrées dans `requirements.txt`, et Git ignore `.venv/`. Le projet final contient également des données préparées, des statistiques visibles, une prédiction numérique, une API accessible avec `/docs`, des graphiques sauvegardés et un README permettant de reproduire l'exécution.
