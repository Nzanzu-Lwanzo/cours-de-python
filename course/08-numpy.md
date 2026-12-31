# NumPy 1 : comprendre les tableaux numériques

## Pourquoi NumPy est essentiel

Python pur stocke les nombres dans des objets individuels. Cette souplesse est pratique, mais un calcul sur beaucoup de données devient moins rapide et nécessite beaucoup de boucles.

NumPy introduit le tableau `ndarray`. Un tableau NumPy contient des éléments homogènes : généralement tous les entiers ou tous les floats. Les valeurs sont placées dans des blocs mémoire proches les unes des autres. Les opérations peuvent être appliquées à tous les éléments sans écrire une boucle Python explicite.

Pandas, scikit-learn, Matplotlib et de nombreux packages scientifiques utilisent NumPy en arrière-plan.

## Installer et importer

```bash
python -m pip install numpy
```

Dans le code :

```python
import numpy as np
```

`np` est l'alias conventionnel. Il reste possible d'importer NumPy sous un autre nom, mais `np` facilite la lecture de tous les exemples.

## Premier tableau

```python
import numpy as np

sales = np.array([120, 95, 140, 175])
print(sales)
print(type(sales))
```

Résultat conceptuel :

```text
[120  95 140 175]
<class 'numpy.ndarray'>
```

`np.array()` reçoit une liste Python, puis construit un tableau NumPy. Il retourne un objet `ndarray`, pas une liste ordinaire.

## Dimension, forme et taille

```python
sales = np.array([120, 95, 140, 175])

print(sales.ndim)
print(sales.shape)
print(sales.size)
```

- `ndim` est le nombre d'axes ;
- `shape` indique la longueur de chaque axe ;
- `size` indique le nombre total d'éléments.

Pour `[120, 95, 140, 175]`, `ndim` vaut `1`, `shape` vaut `(4,)` et `size` vaut `4`.

## Tableau à deux dimensions

```python
prices = np.array([
    [10, 20, 30],
    [15, 25, 35]
])

print(prices)
print(prices.ndim)
print(prices.shape)
print(prices.size)
```

La forme est `(2, 3)` :

- première valeur : deux lignes ;
- seconde valeur : trois colonnes.

## Premier exemple explicite

Supposons que chaque ligne représente un produit et chaque colonne représente une journée.

```python
sales = np.array([
    [12, 15, 11],
    [8, 9, 14],
    [20, 18, 19]
])
```

La première ligne représente le produit 1. La première colonne représente le jour 1.

## Accéder à un élément

```python
print(sales[0, 0])
print(sales[1, 2])
print(sales[-1, -1])
```

- `sales[0, 0]` : ligne 0, colonne 0 ;
- `sales[1, 2]` : ligne 1, colonne 2 ;
- `sales[-1, -1]` : dernière ligne, dernière colonne.

## Opération vectorisée

Une opération vectorisée s'applique à tous les éléments du tableau.

```python
prices = np.array([10, 20, 30])
prices_taxed = prices * 1.18

print(prices_taxed)
```

Python calcule conceptuellement :

```text
10 * 1.18
20 * 1.18
30 * 1.18
```

La boucle existe dans NumPy, souvent en code optimisé, mais elle n'est pas écrite dans le programme Python.

## Comparer NumPy et une boucle Python

Avec une boucle :

```python
result = []
for price in [10, 20, 30]:
    result.append(price * 1.18)
```

Avec NumPy :

```python
result = np.array([10, 20, 30]) * 1.18
```

La seconde forme exprime directement le calcul mathématique. Elle devient particulièrement lisible avec des millions de valeurs.

## Type dtype

```python
numbers = np.array([10, 20, 30])
print(numbers.dtype)
```

`dtype` est le type des éléments. Par exemple, `int64` représente des entiers sur 64 bits sur de nombreux systèmes.

```python
values = np.array([10.5, 20.2])
print(values.dtype)
```

Ce tableau utilise généralement `float64`.

Forcer un type :

```python
values = np.array([10, 20, 30], dtype=np.float32)
print(values.dtype)
```

Le choix `float32` réduit la mémoire et peut être utile dans l'apprentissage profond, mais diminue parfois la précision.

## Inférence de type

Si un tableau contient un float, NumPy peut convertir les entiers en float :

```python
values = np.array([10, 20.5, 30])
print(values)
print(values.dtype)
```

Tous les éléments deviennent des floats afin qu'ils soient représentés dans un type commun.

## Tableaux fréquents

```python
zeros = np.zeros((2, 3))
ones = np.ones((3, 2))
ordered = np.arange(0, 10, 2)
```

- `zeros` remplit un tableau de zéros ;
- `ones` remplit un tableau de uns ;
- `arange` crée des valeurs régulièrement espacées.

## Exercices

1. Créer un tableau NumPy contenant six ventes.
2. Afficher sa dimension, sa forme, sa taille et son type.
3. Ajouter 20 % à toutes les ventes avec une opération vectorisée.
4. Créer une matrice de deux lignes et trois colonnes.
5. Lire l'élément situé à la ligne 1, colonne 2.

**Résultat attendu :**

- pour `[80, 120, 90, 150, 100, 60]`, le tableau est à une dimension, sa forme est `(6,)`, sa taille est `6` et son tableau avec taxe commence par `96.0`;
- une matrice donnée possède une forme `(2, 3)`;
- l'élément demandé correspond exactement à sa position ligne-colonne.
