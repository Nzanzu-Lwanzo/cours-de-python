# NumPy 3 : indexation, slicing, masques et copie

## Index, slice et mask : trouver les bonnes cases

Un **index** (« indice ») est le numéro d'une case. Un **slice** (« tranche ») choisit plusieurs cases voisines. Un **boolean mask** (« masque booléen ») est une liste de réponses vrai/faux qui indique quelles cases garder, comme un tamis qui laisse passer seulement les nombres assez grands.

## Indexation 1D

```python
import numpy as np

temperatures = np.array([18, 21, 24, 26, 30])

print(temperatures[0])
print(temperatures[2])
print(temperatures[-1])
print(temperatures[-2])
```

L'index positif commence à zéro. L'index `-1` désigne le dernier élément.

## Indexation 2D

Pour une matrice :

```python
sales = np.array([
    [120, 130, 125],
    [200, 210, 205],
    [180, 175, 190]
])
```

La position `[ligne, colonne]` donne un élément :

```python
print(sales[0, 1])
print(sales[2, 0])
```

`sales[0, 1]` signifie première ligne et deuxième colonne.

## Slicing 1D

```python
numbers = np.arange(10)

print(numbers[2:7])
print(numbers[:4])
print(numbers[6:])
print(numbers[::2])
print(numbers[::-1])
```

La forme générale est `start:stop:step`.

- `start` est inclus ;
- `stop` est exclu ;
- `step` contrôle le pas ;
- une valeur négative inverse le parcours.

## Slicing 2D

```python
print(sales[:, 0])
print(sales[0, :])
print(sales[1:, :2])
print(sales[:, 1:3])
```

Dans `sales[:, 0]`, `:` signifie « toutes les lignes » et `0` sélectionne la première colonne.

Dans `sales[1:, :2]`, on prend toutes les lignes à partir de la ligne 1 et les deux premières colonnes.

## Fancy indexing

Le fancy indexing utilise une liste ou tableau d'indices pour sélectionner plusieurs positions.

```python
indices = np.array([0, 2])
print(sales[indices])
```

Cette opération retourne une copie, pas une vue simple.

Sélectionner des lignes et colonnes simultanément :

```python
rows = np.array([0, 2])
columns = np.array([1, 2])
print(sales[rows, columns])
```

Le résultat contient `sales[0,1]` puis `sales[2,2]`, pas toutes les combinaisons possibles.

## Masque booléen

Un masque est un tableau composé de booléens.

```python
temperatures = np.array([18, 26, 31, 15, 29])
hot_mask = temperatures >= 25

print(hot_mask)
print(temperatures[hot_mask])
```

Résultat du masque :

```text
[False  True  True False  True]
```

NumPy retourne les éléments dont le masque vaut `True`.

## Plusieurs conditions

Pour combiner des masques, utiliser `&` pour « et » et `|` pour « ou ». Mettre chaque condition entre parenthèses.

```python
moderate = (temperatures >= 20) & (temperatures <= 30)
```

Pour la négation :

```python
not_low = ~(temperatures < 20)
```

## Remplacer des éléments

```python
sales_copy = sales.copy()
sales_copy[sales_copy < 180] = 0
print(sales_copy)
```

Cette syntaxe remplace tous les éléments du tableau vérifiant la condition.

## Vue et copie

Un slice peut retourner une vue : il montre les données d'origine sans en copier toutes les valeurs.

```python
numbers = np.arange(10)
view = numbers[2:6]

view[0] = 99
print(numbers)
```

`numbers` commence aussi par `[0, 1, 99, ...]`, car `view` partage la mémoire.

Utiliser `.copy()` pour créer des données indépendantes :

```python
numbers = np.arange(10)
independent = numbers[2:6].copy()
independent[0] = 99

print(numbers)
print(independent)
```

Ici, `numbers` n'est pas modifié.

Le fancy indexing peut produire une copie. L'indexation 2D doit donc être vérifiée si une modification inattendue apparaît.

## Exercices

1. Créer un tableau représentant les ventes de trois produits sur quatre jours.
2. Sélectionner la première colonne.
3. Sélectionner les deux dernières lignes.
4. Créer un masque pour les ventes supérieures ou égales à 100.
5. Remplacer les petites ventes dans une copie uniquement.
6. Vérifier que le tableau d'origine reste inchangé.

**Résultat attendu :** les dimensions sélectionnées sont exactes, le masque contient autant de valeurs que le tableau, la copie modifiée ne partage plus les modifications avec l'original.
