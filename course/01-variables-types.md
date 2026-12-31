# 2. Variables, types et expressions

## Variables : noms-étiquettes

Une **variable** ressemble à une étiquette collée sur une boîte. L'étiquette est son nom, et le contenu est l'information que l'on veut retrouver. On pourra changer le contenu plus tard sans changer le nom.

## Variables : notion anglaise et traduction

**Variables** signifie « variables ». Une variable est un nom associé à une valeur. Elle permet au programme de conserver une donnée, de la lire plus tard et de la modifier. Une valeur est une information comme le nombre `12` ou le texte `"Awa"`.

Prenons l'idée sous forme humaine :

```text
customer_count -> 125
```

`customer_count` est le nom. `125` est la valeur. L'affectation `=` relie ces deux éléments.

Une variable ne contient pas forcément directement la donnée comme une boîte physique. Elle stocke une référence vers une valeur conservée dans la mémoire Python. Cette nuance devient utile avec les listes et dictionnaires.

## Concept

Une variable donne un nom à une valeur. Python doit connaître cette valeur avant de l'utiliser.

```python
customer_count = 125
average_age = 31.5
city = "Dakar"
is_active = True
```

Une affectation fonctionne de droite à gauche :

```python
subtotal = price * quantity
```

Python calcule d'abord `price * quantity`, puis conserve le résultat dans `subtotal`.

Le nom de variable désigne une référence vers une valeur. Il ne contient pas nécessairement une copie permanente de cette valeur. La réaffectation remplace la référence conservée par le nouveau nom :

```python
score = 10
score = 15
```

La première valeur reste en mémoire seulement si un autre nom la référence encore.

Les noms anglais sont recommandés : `customer_count`, pas `nombre_clients`. Ils ne doivent pas contenir d'espace ni commencer par un chiffre.

## Types principaux

```python
quantity = 3             # int : entier
price = 12.50            # float : nombre décimal
product = "Notebook"     # str : texte
available = True         # bool : vrai/faux
missing_value = None     # None : absence de valeur
```

La fonction `type()` indique le type :

```python
print(type(price))  # <class 'float'>
```

## Opérations

```python
total = quantity * price
remainder = 10 % 3
power = 2 ** 3
print(total, remainder, power)
```

Python affiche `37.5 1 8`.

## Conversion

```python
number = int("42")
text = str(42)
decimal = float("3.14")
```

Les conversions peuvent échouer si la valeur n'est pas valide :

```python
int("quarante")  # ValueError
```

## Formatage et saisie

```python
name = "Inès"
temperature = 27
print(f"{name}: {temperature} degrés")
```

`input()` lit toujours une chaîne :

```python
year_text = input("Votre année de naissance : ")
year = int(year_text)
print(2026 - year)
```

## Exercices

1. Créer des variables pour un produit : `name`, `price`, `quantity`, `discount_rate`.
2. Calculer `subtotal`, `discount` et `total`.
3. Afficher une phrase avec les valeurs.

**Résultat attendu :** pour un produit à 50 avec une quantité de 3 et une remise de 10 %, l'affichage contient un sous-total de 150, une remise de 15 et un total de 135.
