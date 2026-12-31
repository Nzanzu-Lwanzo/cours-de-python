# Python pour la Data Science et l'IA

Ce cours mène du premier programme jusqu'au Machine Learning et à une API FastAPI. Il suit une progression semblable à celle d'un tutoriel structuré par sections : chaque fiche traite une notion précise, explique son fonctionnement, puis propose un exercice avec son résultat attendu.

## Public visé

Les explications supposent que le lecteur n'a aucune connaissance en programmation. Le vocabulaire est introduit avant les exemples. Les noms de variables utilisés dans les exercices sont anglais.

## Installation

Python 3.10 ou supérieur est recommandé. Vérifiez l'installation :

```bash
python --version
```

Créez ensuite un environnement virtuel puis installez les outils du cours :

```bash
python -m venv .venv
python -m pip install --upgrade pip
python -m pip install numpy pandas matplotlib scikit-learn fastapi "uvicorn[standard]" pytest jupyter
```

## 1. Démarrage

1. [Installer Python, VS Code et démarrer](course/00-demarrer.md)
2. [Variables : créer, lire et modifier une donnée](course/01-variables-types.md)
3. [Types intégrés : nombres, textes, booléens et None](course/15-types-valeurs.md)
4. [Syntaxe, indentation et commentaires](course/16-syntaxe-commentaires.md)
5. [Saisie utilisateur et affichage formaté](course/17-entree-sortie.md)
6. [Opérations arithmétiques et opérateurs d'affectation](course/18-operateurs.md)

## 2. Prendre des décisions

7. [Comparateurs et conditions if/elif/else](course/02-conditions.md)
8. [Opérateurs logiques et valeurs de vérité](course/19-logique-booleenne.md)
9. [Expressions conditionnelles ternaires](course/20-expressions-ternaires.md)

## 3. Parcourir des données

10. [Boucles for, range et while](course/04-boucles.md)
11. [break, continue, pass et boucles else](course/21-boucles-avancees.md)
12. [Listes, tuples et tranches](course/03-chaines-collections.md)
13. [Itérables, unpacking, map, filter et reduce](course/22-listes-avancees.md)
14. [Dictionnaires et compréhensions](course/23-dictionnaires-ensembles.md)

## 4. Organiser le code

15. [Fonctions, paramètres et valeurs de retour](course/05-fonctions-modules.md)
16. [Arguments nommés, *args, **kwargs et fonctions récursives](course/24-fonctions-avancees.md)
17. [Lambda, générateurs, décorateurs et annotations](course/25-fonctions-outils.md)
18. [Modules, packages et portée des variables](course/26-modules-portee.md)
19. [Exceptions : try, except, else et finally](course/27-exceptions.md)
20. [Fichiers texte, CSV, chemins et répertoires](course/06-fichiers-erreurs.md)

## 5. Programmation orientée objet

21. [Classes, objets, méthodes et constructeur](course/07-programmation-objet.md)
22. [Attributs, propriétés, héritage et classes abstraites](course/28-oop-avancee.md)
23. [Dataclass, Enum, exceptions personnalisées et SOLID](course/29-oop-data.md)

## 6. Qualité, automatisation et outils

24. [Expressions régulières](course/34-regex.md)
25. [Tests unitaires avec pytest](course/35-tests.md)
26. [Méthode de travail, environnement et projet](course/14-methode-projet.md)

## 7. NumPy : calcul scientifique

27. [Premiers tableaux NumPy](course/08-numpy.md)
28. [Types, formes et création de tableaux](course/37-numpy-types.md)
29. [Indexation, slicing et masques](course/30-numpy-avance.md)
30. [Agrégations, opérations et broadcasting](course/38-numpy-calcul.md)
31. [Valeurs aléatoires, algèbre linéaire et vues](course/39-numpy-algebre.md)

## 8. Pandas : données tabulaires

32. [Series, DataFrames et inspection](course/09-pandas.md)
33. [Sélection, nettoyage et types](course/40-pandas-nettoyage.md)
34. [Fusion, concaténation et remodelage](course/31-pandas-avance.md)
35. [Groupby, agrégations et tableaux croisés](course/41-pandas-aggregation.md)
36. [Séries temporelles, catégories et export](course/32-pandas-donnees.md)

## 9. Visualisation

37. [Principes de visualisation et Matplotlib](course/10-visualisation.md)
38. [Graphiques statistiques, styles et sous-graphiques](course/42-visualisation-avance.md)

## 10. Statistiques

39. [Statistiques descriptives détaillées](course/11-statistiques.md)
40. [Probabilités, distributions et tests](course/43-statistiques-avance.md)

## 11. Machine Learning

41. [Premier modèle et séparation entraînement/test](course/12-machine-learning.md)
42. [Prétraitement, validation croisée et pipelines](course/33-machine-learning-avance.md)
43. [Régression, classification et métriques approfondies](course/44-machine-learning-modeles.md)
44. [Projet Machine Learning complet](course/45-machine-learning-projet.md)

## 12. FastAPI

45. [Premier serveur et routage HTTP](course/13-fastapi.md)
46. [Pydantic, paramètres et réponses](course/46-fastapi-pydantic.md)
47. [Dépendances, bases de données et services](course/36-fastapi-avance.md)
48. [Authentification, tests, déploiement et modèle de prédiction](course/47-fastapi-production.md)

## Résultat attendu

À la fin du parcours, l'apprenant peut lire et écrire du Python, manipuler des collections, nettoyer des données, construire des graphiques, entraîner un modèle simple, créer des tests et exposer une prédiction par une API.