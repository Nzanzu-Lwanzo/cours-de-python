# NumPy 4 : agrégations, opérations et broadcasting

## Aggregation et broadcasting : résumer et adapter les calculs

Une **aggregation** (« agrégation ») résume plusieurs nombres en un résultat, comme additionner toutes les pièces d'une tirelire. Le **broadcasting** (« diffusion ») permet d'appliquer une valeur ou un petit tableau à un tableau plus grand quand leurs formes s'accordent ; imagine ajouter la même taxe à chaque prix d'une liste.

## Agrégations

Une agrégation réduit plusieurs valeurs à une seule ou à moins de valeurs.

```python
import numpy as np

sales = np.array([80, 120, 90, 150])

print(sales.sum())
print(sales.mean())
print(sales.min())
print(sales.max())
print(sales.prod())
print(sales.std())
print(sales.var())
```

Interprétation :

- `sum` additionne ;
- `mean` calcule la moyenne ;
- `min` trouve le minimum ;
- `max` trouve le maximum ;
- `prod` calcule le produit ;
- `std` calcule l'écart-type ;
- `var` calcule la variance.

## Agrégation selon un axe

```python
matrix = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

print(matrix.sum(axis=0))
print(matrix.sum(axis=1))
print(matrix.mean(axis=0))
```

`axis=0` s'applique verticalement. `axis=1` s'applique horizontalement.

## keepdims

`keepdims=True` conserve les dimensions pour les opérations suivantes :

```python
row_totals = matrix.sum(axis=1, keepdims=True)
print(row_totals)
print(matrix / row_totals)
```

Cette seconde opération divise chaque ligne par son total.

## Broadcasting

Le broadcasting permet à NumPy d'effectuer une opération entre des tableaux de formes différentes lorsqu'elles sont compatibles.

```python
prices = np.array([10, 20, 30])
tax_rate = 1.18

print(prices * tax_rate)
```

Le scalaire est appliqué à chaque élément.

### Exemple avec deux dimensions

```python
prices = np.array([[100], [200]])
quantities = np.array([1, 2, 3])

print(prices * quantities)
```

Les formes sont `(2, 1)` et `(1, 3)`. NumPy les transforme conceptuellement en `(2, 3)` :

```text
[[100, 200, 300],
 [200, 400, 600]]
```

## Règle des dimensions compatibles

Deux dimensions sont compatibles si elles sont égales ou si l'une vaut 1.

Exemples :

- `(3,)` et `(2, 3)` : compatible ;
- `(4, 1)` et `(4, 3)` : compatible ;
- `(2, 3)` et `(3, 2)` : incompatible si aucune dimension ajoutée ne résout le conflit.

Une incompatibilité produit `ValueError: operands could not be broadcast together`.

## Différence élément par élément

Deux tableaux de mêmes formes se combinent élément par élément :

```python
a = np.array([10, 20, 30])
b = np.array([1, 2, 3])

print(a + b)
print(a - b)
print(a * b)
print(a / b)
```

## Valeurs infinies et valeurs manquantes

```python
values = np.array([10.0, np.nan, 30.0, np.inf])

print(np.isnan(values))
print(np.isinf(values))
print(np.isnan(values).sum())
print(np.nanmean(values))
```

`np.nanmean()` ignore les NaN. La moyenne reste `20.0` ici, malgré une valeur infinie ; il est donc préférable de traiter aussi les infinis.

Nettoyage simple :

```python
valid_values = values[np.isfinite(values)]
print(valid_values)
```

`np.isfinite()` conserve les nombres finis.

## Fonctions conditionnelles

```python
temperatures = np.array([18, 26, 31])
labels = np.where(temperatures >= 25, "hot", "moderate")
print(labels)
```

`np.where(condition, valeur_vraie, valeur_fausse)`.

## Tableau booléen

```python
print((temperatures >= 25).all())
print((temperatures >= 25).any())
```

`all()` exige que tous les éléments soient vrais. `any()` suffit qu'un seul élément soit vrai.

## Exercices

1. Calculer moyenne, variance et écart-type d'un tableau.
2. Additionner une matrice le long de chaque axe.
3. Diviser chaque ligne par son total.
4. Appliquer une taxe à plusieurs prix avec broadcasting.
5. Nettoyer les NaN et infinis.

**Résultat attendu :** les quatre agrégations sont numériques, les sommes d'axes ont les formes attendues, chaque ligne normalisée possède une somme proche de 1, les infinis et NaN sont exclús des valeurs finies.
