# Listes avancées : itérables, unpacking, map, filter et reduce

## Iterable et iterator : parcours d'une collection

Un **iterable** (« objet itérable ») est comme une playlist : on peut demander ses éléments l'un après l'autre. Un **iterator** (« itérateur ») est comme le doigt qui montre la chanson suivante et se souvient de l'endroit où l'on est.

## Iterable, iterator, unpacking and higher-order functions

**Iterable** signifie « objet itérable ». Il peut être parcouru élément par élément. **Iterator** signifie « itérateur » : c'est l'objet qui fournit les éléments successifs.

**Unpacking** signifie « déballage ». Il répartit plusieurs éléments entre plusieurs variables.

**Higher-order functions** signifie « fonctions d'ordre supérieur ». `map`, `filter` et `reduce` reçoivent une fonction, puis l'appliquent à des données. Le paramètre de fonction peut être une fonction normale ou une lambda.

## Unpacking

Le unpacking affecte plusieurs éléments à plusieurs variables.

```python
coordinates = (14.6937, -17.4441)
latitude, longitude = coordinates
```

Le nombre de variables doit correspondre aux éléments, sauf avec `*` :

```python
head, *tail = [10, 20, 30, 40]
print(head)
print(tail)
```

## Itérables et itérateurs

Une liste est iterable : elle peut être parcourue élément par élément.

```python
for city in ["Dakar", "Paris", "Tokyo"]:
    print(city)
```

Un objet renvoyé par `iter()` est un itérateur. `next()` demande l'élément suivant.

```python
values = iter([10, 20])
print(next(values))
print(next(values))
```

L'absence d'élément suivant produit `StopIteration`.

## map

`map()` transforme chaque élément :

```python
prices = [10, 20, 30]
taxed_prices = list(map(lambda price: price * 1.18, prices))
print(taxed_prices)
```

Une fonction nommée est souvent plus lisible qu'une lambda.

## filter

`filter()` conserve les éléments pour lesquels la fonction renvoie `True`.

```python
sales = [80, 120, 90, 150]
large_sales = list(filter(lambda value: value >= 100, sales))
print(large_sales)
```

## reduce

`reduce()` combine tous les éléments en une valeur unique.

```python
from functools import reduce

sales = [80, 120, 150]
total = reduce(lambda accumulator, value: accumulator + value, sales)
print(total)
```

Pour les débutants, une boucle ou `sum()` est souvent plus simple.

## Exercices

1. Unpacking une liste contenant une région et ses deux villes.
2. Transformer une liste de températures en degrés Fahrenheit.
3. Filtrer les températures négatives.
4. Additionner une liste avec `reduce`.

**Résultat attendu :** trois opérations visibles : transformation complète, seules les températures négatives conservées, puis une somme numérique.
