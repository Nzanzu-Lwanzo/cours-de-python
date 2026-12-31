# Types intégrés : nombres, textes, booléens et None

## Data types : sortes d'informations

Un **data type** (« type de donnée ») indique quelle sorte d'information on manipule. C'est comme ranger des objets dans des boîtes différentes : les nombres servent aux calculs, les mots servent au texte et les valeurs vrai/faux servent aux décisions.

## Built-in types : types intégrés

**Built-in types** signifie « types intégrés ». Ils sont disponibles directement dans Python, sans importer de bibliothèque.

Python doit connaître un type pour savoir quelles opérations sont légales. Par exemple, `10 * 3` calcule `30`, mais `"10" * 3` produit `"101010"` parce que `"10"` est une chaîne. La présence ou l'absence de guillemets change donc complètement la signification.

## Découvrir le type

Un type décrit les opérations possibles sur une valeur. `type()` permet de l'inspecter.

```python
age = 28
height = 1.75
name = "Awa"
is_member = True
middle_name = None

print(type(age))
print(type(height))
print(type(name))
print(type(is_member))
print(type(middle_name))
```

Python est à typage dynamique : une variable peut recevoir plus tard une valeur d'un autre type.

```python
value = 10
value = "dix"
```

Ce comportement est autorisé, mais peut rendre un programme difficile à comprendre. Il est préférable de garder un usage stable pour chaque variable.

## Entiers

Un `int` représente un entier sans partie décimale :

```python
customer_count = 125
negative_temperature = -4
```

Python peut gérer de grands entiers.

## Floats

Un `float` représente un nombre à virgule dans la mémoire de l'ordinateur :

```python
average_age = 31.5
tax_rate = 0.18
```

Les calculs financiers peuvent montrer des arrondis inattendus :

```python
print(0.1 + 0.2)
```

Pour de l'argent strictement réglementé, préférer `Decimal` à des additions répétées avec `float`.

## Booléens

`True` et `False` représentent deux états. Python les écrit avec une majuscule :

```python
is_active = True
has_payment = False
```

Des conditions produisent des booléens :

```python
score = 15
is_passed = score >= 10
print(is_passed)
```

## None

`None` signifie qu'une variable ne contient aucune valeur significative. Il est différent de `0`, `False` ou `""`.

```python
phone_number = None

if phone_number is None:
    print("Numéro absent")
```

Utiliser `is None` ou `is not None`, pas `==`.

## Changer de type

```python
number = int("42")
decimal = float("3.14")
text = str(42)
```

Une conversion peut échouer :

```python
try:
    number = int("quarante")
except ValueError:
    print("Valeur invalide")
```

## Exercices

1. Créer une variable de chaque type : `int`, `float`, `str`, `bool` et `None`.
2. Afficher sa valeur et son type.
3. Convertir `"250"` en entier puis ajouter `50`.
4. Trouver la différence entre `None`, `0` et `""`.

**Résultat attendu :** cinq types identifiés séparément, la conversion donne `300`, et une comparaison avec `None` ne considère pas `0` ou `""` comme égal à `None`.
