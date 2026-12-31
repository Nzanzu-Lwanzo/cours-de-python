# NumPy 5 : valeurs aléatoires, algèbre linéaire et reproductibilité

## Randomness and linear algebra : tirages et calculs de grilles

Une valeur **random** (« aléatoire ») est comme un tirage au sort. Une **matrix** (« matrice ») est une grille de nombres. L'algèbre linéaire rassemble les règles permettant de calculer avec ces grilles, par exemple pour résoudre plusieurs équations en même temps.

## Générateur aléatoire

N'utilisez pas `np.random.seed` avec le style ancien dans du nouveau code. Utilisez un générateur moderne :

```python
import numpy as np

rng = np.random.default_rng(42)
```

La graine `42` rend les résultats reproductibles.

## Tirages fréquents

```python
print(rng.random(5))
print(rng.integers(1, 7, size=10))
print(rng.normal(loc=170, scale=10, size=5))
```

- `random` produit des floats entre 0 inclus et 1 exclu ;
- `integers` produit des entiers dans une plage ;
- `normal` produit une distribution normale.

## Mélanger et choisir

```python
customers = np.array(["Awa", "Jean", "Moussa"])
print(rng.choice(customers, size=3, replace=False))
```

`replace=False` interdit de tirer deux fois le même élément.

## Produit matriciel

```python
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print(a @ b)
print(np.matmul(a, b))
```

`@` représente le produit matriciel. Ce n'est pas une simple multiplication élément par élément.

Pour des formes `(m, n)` et `(n, p)`, le résultat est `(m, p)`.

## Multiplication élément par élément

```python
print(a * b)
```

Ici chaque position est multipliée par celle située à la même position.

## Transposition

```python
print(a.T)
```

La transposition échange les lignes et les colonnes.

## Produit scalaire

```python
x = np.array([1, 2, 3])
y = np.array([4, 5, 6])

print(np.dot(x, y))
```

Le résultat est `32`.

## Norme

```python
print(np.linalg.norm(x))
```

La norme euclidienne vaut environ `3.741657`.

## Résolution de système

```python
coefficients = np.array([[3, 1], [1, 2]], dtype=float)
values = np.array([9, 8], dtype=float)

solution = np.linalg.solve(coefficients, values)
print(solution)
```

Cela résout `coefficients @ solution = values`.

## Inverse et déterminant

```python
print(np.linalg.det(coefficients))
print(np.linalg.inv(coefficients))
```

Une matrice ayant un déterminant nul n'est pas inversible.

## Exercices

1. Créer un générateur avec une graine.
2. Générer dix entiers entre 1 et 100.
3. Générer 1000 observations normales de moyenne 50 et d'écart-type 5.
4. Calculer le produit matriciel de deux matrices.
5. Résoudre un système 2 × 2.

**Résultat attendu :** les tirages avec la même graine sont identiques, les valeurs normales restent proches de 50, le produit matriciel possède une forme 2 × 2, et la solution vérifie l'équation lorsqu'elle est recomposée.
