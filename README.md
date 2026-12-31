# Python pour la Data Science et l'IA

Ce cours mène du premier programme jusqu'au Machine Learning et à une API FastAPI. Il suit une progression semblable à celle d'un tutoriel structuré par sections : chaque fiche traite une notion précise, explique son fonctionnement, puis propose un exercice avec son résultat attendu.

## Public visé

Ce cours s'adresse à une personne qui n'a jamais programmé. Il ne faut pas connaître les termes techniques à l'avance : chaque leçon commence par les expliquer avec des mots simples et un exemple concret, puis donne le nom anglais utilisé dans le code et la documentation.

Quand un mot nouveau apparaît, la leçon doit répondre à trois questions : « Qu'est-ce que c'est ? », « À quoi ça sert ? » et « Que fait-il dans cet exemple ? ». Si une notion est détaillée plus tard, la leçon indique où la retrouver. Les noms de variables dans les exemples restent en anglais, comme dans la plupart des tutoriels Python.

## Ordre des fichiers

Les fichiers du dossier [course](/home/olwanzo/codebase/pyclass/course) suivent maintenant exactement le parcours ci-dessous. Les préfixes `00` à `48` permettent de suivre les notions en ordre croissant : chaque chapitre prépare les notions suivantes.

## Apprendre sans prérequis technique

On peut imaginer le cours comme une visite guidée : chaque fois qu'un nouvel outil apparaît, on explique d'abord ce qu'il fait et pourquoi on en a besoin, avant de demander de s'en servir.

Les leçons donnent le nom anglais, sa traduction et une explication concrète. Par exemple, un **loop** (« boucle ») est comme une consigne « fais ceci pour chaque jouet dans la boîte » : on répète la même action sans la recopier pour chaque jouet.

Exemples :

- **Variables** : des noms servant à retrouver des informations, comme les étiquettes sur des boîtes ;
- **Loops** : des boucles répétant une action, comme vérifier chaque jouet d'une boîte ;
- **Functions** : des fonctions regroupant des étapes sous un nom, comme une recette que l'on peut refaire ;
- **Exceptions** : des signaux annonçant qu'une opération ne peut pas continuer normalement ;
- **Arrays** : des tableaux NumPy rangeant des nombres dans une grille ;
- **DataFrames** : des tables Pandas avec des noms de colonnes, comme un tableau de suivi ;
- **Endpoints** : des portes d'entrée d'une API, chacune répondant à une demande précise.

Ne traduisez pas automatiquement les noms anglais dans le code. Les symboles `for`, `while`, `def`, `class`, `except`, `np.array`, `DataFrame` et `@app.get` ont exactement les noms utilisés par Python.

Pour reconnaître rapidement les concepts :

- cherchez d'abord le titre anglais ;
- lis ensuite la traduction française ;
- identifiez l'objectif du concept ;
- suivez son fonctionnement étape par étape ;
- relisez l'exemple en isolant ce qui entre, ce que le code change et ce qui sort ;
- ne mémorisez pas un terme avant d'avoir compris à quoi il sert.

- [Consulter le glossaire bilingue complet](course/25-glossaire-bilingue.md)

## Installation

Commencez par [installer Python et VS Code](course/00-demarrer.md). Pour exécuter les exemples, ouvrez le terminal (la fenêtre où l'on écrit des commandes) dans le dossier du projet.

Les commandes suivantes créent une petite installation isolée appelée **environnement virtuel**. Elle garde les outils du cours séparés des autres projets ; les détails se trouvent dans [Méthode de projet](course/26-methode-projet.md).

Créer l'environnement :

```powershell
# Windows
py -m venv .venv
```

```bash
# macOS ou Linux
python3 -m venv .venv
```

L'activer :

```powershell
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS ou Linux
source .venv/bin/activate
```

Puis installer les bibliothèques nécessaires aux exemples :

```bash
python -m pip install numpy pandas matplotlib scikit-learn fastapi "uvicorn[standard]" pytest jupyter
```

`pip` est l'outil qui installe les bibliothèques Python. `python -m pip` le lance dans l'environnement actif pour éviter de les installer au mauvais endroit.

## 1. Démarrage

1. [Installer Python, VS Code et démarrer](course/00-demarrer.md)
2. [Variables : créer, lire et modifier une donnée](course/01-variables-types.md)
3. [Types intégrés : nombres, textes, booléens et None](course/02-types-valeurs.md)
4. [Syntaxe, indentation et commentaires](course/03-syntaxe-commentaires.md)
5. [Saisie utilisateur et affichage formaté](course/04-entree-sortie.md)
6. [Opérations arithmétiques et opérateurs d'affectation](course/05-operateurs.md)

## 2. Prendre des décisions

7. [Comparateurs et conditions if/elif/else](course/06-conditions.md)
8. [Opérateurs logiques et valeurs de vérité](course/07-logique-booleenne.md)
9. [Expressions conditionnelles ternaires](course/08-expressions-ternaires.md)

## 3. Parcourir des données

10. [Boucles for, range et while](course/09-boucles.md)
11. [break, continue, pass et boucles else](course/10-boucles-avancees.md)
12. [Listes, tuples et tranches](course/11-chaines-collections.md)
13. [Itérables, unpacking, map, filter et reduce](course/12-listes-avancees.md)
14. [Dictionnaires et compréhensions](course/13-dictionnaires-ensembles.md)

## 4. Organiser le code

15. [Fonctions, paramètres et valeurs de retour](course/14-fonctions-modules.md)
16. [Arguments nommés, *args, **kwargs et fonctions récursives](course/15-fonctions-avancees.md)
17. [Lambda, générateurs, décorateurs et annotations](course/16-fonctions-outils.md)
18. [Modules, packages et portée des variables](course/17-modules-portee.md)
19. [Exceptions : try, except, else et finally](course/18-exceptions.md)
20. [Fichiers texte, CSV, chemins et répertoires](course/19-fichiers-erreurs.md)

## 5. Programmation orientée objet

21. [Classes, objets, méthodes et constructeur](course/20-programmation-objet.md)
22. [Attributs, propriétés, héritage et classes abstraites](course/21-oop-avancee.md)
23. [Dataclass, Enum, exceptions personnalisées et SOLID](course/22-oop-data.md)

## 6. Qualité, automatisation et outils

24. [Expressions régulières](course/23-regex.md)
25. [Tests unitaires avec pytest](course/24-tests.md)
26. [Glossaire bilingue des concepts anglais](course/25-glossaire-bilingue.md)
27. [Méthode de travail, environnement et projet](course/26-methode-projet.md)

## 7. NumPy : calcul scientifique

28. [Premiers tableaux NumPy](course/27-numpy.md)
29. [Types, formes et création de tableaux](course/28-numpy-types.md)
30. [Indexation, slicing et masques](course/29-numpy-indexation.md)
31. [Agrégations, opérations et broadcasting](course/30-numpy-calcul.md)
32. [Valeurs aléatoires, algèbre linéaire et vues](course/31-numpy-algebre.md)

## 8. Pandas : données tabulaires

33. [Series, DataFrames et inspection](course/32-pandas.md)
34. [Sélection, nettoyage et types](course/33-pandas-nettoyage.md)
35. [Fusion, concaténation et remodelage](course/34-pandas-fusions.md)
36. [Groupby, agrégations et tableaux croisés](course/35-pandas-aggregation.md)
37. [Séries temporelles, catégories et export](course/36-pandas-donnees.md)

## 9. Visualisation

38. [Principes de visualisation et Matplotlib](course/37-visualisation.md)
39. [Graphiques statistiques, styles et sous-graphiques](course/38-visualisation-avance.md)

## 10. Statistiques

40. [Statistiques descriptives détaillées](course/39-statistiques.md)
41. [Probabilités, distributions et tests](course/40-statistiques-avancees.md)

## 11. Machine Learning

42. [Premier modèle et séparation entraînement/test](course/41-machine-learning.md)
43. [Prétraitement, validation croisée et pipelines](course/42-machine-learning-avance.md)
44. [Régression, classification et métriques approfondies](course/43-machine-learning-modeles.md)
45. [Projet Machine Learning complet](course/44-machine-learning-projet.md)

## 12. FastAPI

46. [Premier serveur et routage HTTP](course/45-fastapi.md)
47. [Pydantic, paramètres et réponses](course/46-fastapi-pydantic.md)
48. [Dépendances, bases de données et services](course/47-fastapi-dependances.md)
49. [Authentification, tests, déploiement et modèle de prédiction](course/48-fastapi-production.md)

## Résultat attendu

À la fin du parcours, l'apprenant peut lire et écrire du Python, manipuler des collections, nettoyer des données, construire des graphiques, entraîner un modèle simple, créer des tests et exposer une prédiction par une API.

## Documentation MkDocs

Installer les dépendances de documentation :

```bash
python -m pip install -r requirements-docs.txt
```

Prévisualiser le site :

```bash
python -m mkdocs serve
```

Générer le site statique :

```bash
python -m mkdocs build --strict
```

## Déploiement GitHub Pages

Dans `Settings -> Pages -> Build and deployment -> Source`, sélectionner **GitHub Actions**. Ce réglage ne peut pas être activé de manière fiable uniquement depuis le workflow : la source du dépôt doit autoriser GitHub Pages.

Après l'activation :

1. pousser sur la branche `main` ;
2. attendre le job `build` ;
3. attendre le job `deploy` ;
4. ouvrir l'URL affichée dans `Settings -> Pages`.