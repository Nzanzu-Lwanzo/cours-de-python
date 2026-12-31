# NumPy avancé : indexation, masques, vues et broadcasting

## Indexation multidimensionnelle

```python
import numpy as np

matrix = np.array([[10, 20, 30], [40, 50, 60]])
print(matrix[1, 2])
print(matrix[:, 1])
print(matrix[0, :])
```

`:` signifie « tous les éléments de cet axe ».

## Fancy indexing

```python
indices = np.array([0, 2])
print(matrix[:, indices])
```

## Masque booléen

```python
temperatures = np.array([18, 26, 31, 15])
hot = temperatures[temperatures >= 25]
print(hot)
```

Le masque est un tableau de booléens de même longueur.

## Broadcasting

NumPy peut appliquer une opération sans créer explicitement des tableaux identiques :

```python
prices = np.array([[100], [200]])
quantities = np.array([1, 2, 3])
print(prices * quantities)
```

La forme `(2, 1)` est étendue sur `(1, 3)`.

## Views et copies

```python
array = np.arange(10)
view = array[2:5]
copy = array[2:5].copy()

view[0] = 99
print(array)
```

Une modification de `view` peut modifier le tableau d'origine. `copy()` crée des données indépendantes.

## Exercices

1. Extraire une colonne d'une matrice.
2. Sélectionner les lignes dont une première colonne dépasse un seuil.
3. Appliquer une taxe avec broadcasting.
4. Modifier une copie sans modifier l'original.

**Résultat attendu :** les dimensions restent cohérentes, les lignes filtrées sont exactes, les valeurs taxées sont numériques, et le tableau original reste inchangé après modification de la copie.
