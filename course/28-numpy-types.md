# NumPy 2 : formes, types et création détaillée

## Shape et dtype : taille de la grille et sorte de ses cases

**Shape** (« forme ») indique combien de lignes et de colonnes il y a, comme lire les dimensions d'un cahier quadrillé. **Dtype** (« type des données ») indique quelle sorte de valeur chaque case contient, comme décider qu'une boîte ne reçoit que des entiers ou que des nombres décimaux.

## Comprendre la forme

La forme décrit le nombre d'éléments sur chaque axe. Elle ne donne pas le type ni le nombre total d'éléments.

```python
import numpy as np

vector = np.array([1, 2, 3])
matrix = np.array([[1, 2, 3], [4, 5, 6]])
cube = np.zeros((2, 3, 4))

print(vector.shape)
print(matrix.shape)
print(cube.shape)
```

Résultat :

```text
(3,)
(2, 3)
(2, 3, 4)
```

Un tableau 3D peut représenter, par exemple, trois couleurs pour deux lignes et quatre colonnes.

## Axes

Pour une matrice `(2, 3)` :

- l'axe 0 parcourt les deux lignes ;
- l'axe 1 parcourt les trois colonnes.

Cette notion sera importante pour les sommes et moyennes.

```python
matrix = np.array([[10, 20, 30], [40, 50, 60]])

print(matrix.sum(axis=0))
print(matrix.sum(axis=1))
print(matrix.sum())
```

`axis=0` regroupe verticalement les lignes. `axis=1` additionne horizontalement chaque ligne.

## reshape

`reshape()` change la forme sans changer les éléments ni leur ordre.

```python
values = np.arange(12)
matrix = values.reshape(3, 4)

print(matrix)
print(matrix.shape)
```

La seule contrainte est que le nombre d'éléments reste le même : 12 éléments peuvent former une forme `(3, 4)`, `(4, 3)`, `(2, 2, 3)` ou un vecteur `(12,)`.

Utiliser `-1` pour demander à NumPy de déduire une dimension :

```python
matrix = values.reshape(3, -1)
print(matrix.shape)
```

NumPy calcule que la seconde dimension vaut 4.

## Créer des tableaux réguliers

### zeros

```python
zeros = np.zeros((2, 3))
```

### ones

```python
ones = np.ones((2, 3), dtype=np.int16)
```

### full

```python
full = np.full((2, 3), 7)
```

### eye

```python
identity = np.eye(4)
```

La matrice identité contient des 1 sur sa diagonale principale.

### arange

```python
timestamps = np.arange(0, 10, 2)
```

`arange` suit une logique proche de `range`, mais retourne un tableau NumPy.

### linspace

```python
points = np.linspace(0, 1, 5)
```

`linspace(0, 1, 5)` produit cinq nombres régulièrement espacés, bornes incluses :

```text
0.0, 0.25, 0.5, 0.75, 1.0
```

## Types numériques

Types courants :

- `np.int32` : entier 32 bits ;
- `np.int64` : entier 64 bits ;
- `np.float32` : float 32 bits ;
- `np.float64` : float 64 bits ;
- `np.bool_` : booléen ;
- `np.str_` : chaîne NumPy.

```python
integer = np.array([1, 2, 3], dtype=np.int32)
decimal = np.array([1.1, 2.2], dtype=np.float64)
```

## Conversion

```python
values = np.array([1.2, 2.8, 3.5])
integers = values.astype(np.int64)
```

`astype()` transforme les valeurs en type demandé. Ici, les parties décimales sont tronquées, pas arrondies.

Avant une conversion, il faut vérifier que les données ont du sens :

```python
text_values = np.array(["10", "20", "30"])
numbers = text_values.astype(np.int64)
```

## Chaînes mélangées

Si NumPy reçoit des nombres et des chaînes, il choisit souvent un type texte commun :

```python
mixed = np.array([10, "20"])
print(mixed)
print(mixed.dtype)
```

Ce tableau peut contenir `"10"` et `"20"` tous les deux sous forme de chaînes. Une opération arithmétique échoue ou donne un comportement inattendu.

Dans Pandas, ce problème est plus fréquent avec des colonnes contenant des prix `"100 €"` ou des valeurs `"unknown"`.

## Exercices

1. Créer un tableau de 12 entiers avec `arange`.
2. Le remodeler en forme `(3, 4)`.
3. Calculer la somme par colonne et par ligne.
4. Générer cinq valeurs régulières entre 0 et 100 avec `linspace`.
5. Convertir un tableau float en tableau entier.

**Résultat attendu :** 12 éléments restent présents après `reshape`, les sommes d'axes correspondantes utilisent les bonnes dimensions, `linspace` contient cinq bornes incluses, et la conversion entière supprime explicitement les décimales.
