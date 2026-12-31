# 15. Méthode de travail et projet final

## Démarrer un projet proprement

Structure possible :

```text
project/
  main.py
  data/
  notebooks/
  tests/
  requirements.txt
```

Générer une liste approximative des packages :

```bash
python -m pip freeze > requirements.txt
```

Pour un projet partageable, documenter aussi l'installation et les commandes dans un `README.md`.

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
2. Ajouter au moins un test sur une fonction de calcul.
3. Vérifier un cas normal et un cas avec données invalides.

**Résultat attendu :** le projet contient des données préparées, des statistiques visibles, une prédiction numérique, une API accessible avec `/docs`, des graphiques sauvegardés et un README permettant de reproduire l'exécution.
