# 9. NumPy : tableaux numériques

## Pourquoi NumPy

NumPy calcule efficacement sur des tableaux numériques. Pandas, scikit-learn et de nombreux packages reposent sur lui.

```python
import numpy as np

array = np.array([10, 20, 30])
print(array)
print(array.dtype)
```

## Indexation et formes

```python
matrix = np.array([[1, 2, 3], [4, 5, 6]])
print(matrix.shape)  # (2, 3)
print(matrix[0, 1])  # 2
print(matrix[:, 1])  # deuxième colonne
```

## Opérations vectorisées

Sans boucle, une opération s'applique à tous les éléments :

```python
prices = np.array([10, 20, 30])
prices_taxed = prices * 1.18
print(prices_taxed)
```

Résultat : `[11.8, 23.6, 35.4]` selon l'affichage.

## Statistiques

```python
values = np.array([12, 15, 18, 21])
print(values.mean())
print(values.min())
print(values.max())
print(values.std())
```

## Filtrer

```python
temperatures = np.array([18, 25, 31, 17, 29])
hot_temperatures = temperatures[temperatures >= 25]
print(hot_temperatures)
```

## Valeurs manquantes

```python
values = np.array([10, np.nan, 30])
print(np.isnan(values))
print(np.nanmean(values))
```

## Tableaux fréquents

```python
np.zeros((2, 3))
np.ones((3, 2))
np.arange(0, 10, 2)
np.random.default_rng(42)
```

Pour des données reproductibles, fixer une graine ou créer un générateur avec une graine.

## Exercices

1. Créer un tableau de six ventes.
2. Calculer la moyenne, le minimum et le maximum.
3. Sélectionner les ventes supérieures ou égales à 100.
4. Ajouter une taxe de 20 % à toutes les ventes.

**Résultat attendu :** avec `[80, 120, 90, 150, 100, 60]`, la moyenne est `100.0`, les ventes filtrées sont `[120, 150, 100]`, et les valeurs avec taxe commencent par `96.0`.
