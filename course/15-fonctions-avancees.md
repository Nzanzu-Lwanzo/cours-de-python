# Arguments avancés : nommé, *args, **kwargs et récursion

## Arguments and recursion : donner les ingrédients

Un **argument** (« argument ») est une information donnée à une fonction, comme la quantité d'un ingrédient dans une recette. La **recursion** (« récursion ») est une fonction qui se rappelle elle-même, comme des poupées russes ; elle doit toujours avoir une règle qui arrête l'ouverture.

## Arguments and recursion

**Arguments** signifie « arguments ». Ce sont les valeurs envoyées à une fonction. **Parameters** signifie « paramètres » : les noms déclarés dans la fonction pour recevoir ces valeurs.

**Recursion** signifie « récursion ». Une fonction récursive s'appelle elle-même. Elle est sûre uniquement si chaque appel se rapproche d'une condition d'arrêt.

## Arguments positionnels et nommés

```python
def calculate_total(price, quantity):
    return price * quantity

print(calculate_total(20, 3))
print(calculate_total(quantity=3, price=20))
```

Les arguments nommés améliorent la lisibilité.

## *args

`*args` accepte un nombre variable d'arguments positionnels.

```python
def average(*values):
    return sum(values) / len(values)

print(average(10, 20, 30))
```

À l'intérieur, `values` est un tuple.

## **kwargs

`**kwargs` accepte des arguments nommés variables.

```python
def create_profile(name, **details):
    return {"name": name, **details}

profile = create_profile("Awa", city="Dakar", role="Analyst")
print(profile)
```

À l'intérieur, `details` est un dictionnaire.

## Fonction récursive

Une fonction récursive s'appelle elle-même.

```python
def countdown(number):
    if number == 0:
        print("Décollage")
        return
    print(number)
    countdown(number - 1)
```

Tout appel récursif doit se rapprocher d'une condition d'arrêt.

Exemple mathématique :

```python
def factorial(number):
    if number <= 1:
        return 1
    return number * factorial(number - 1)
```

Une récursion trop profonde peut dépasser la limite Python.

## Docstrings

Une docstring documente une fonction :

```python
def average(values):
    """Return the arithmetic mean of a non-empty sequence."""
    return sum(values) / len(values)
```

## Exercices

1. Créer une fonction `sum_numbers(*numbers)`.
2. Créer une fonction `create_record(record_id, **fields)`.
3. Créer une récursion calculant la somme de 1 à `number`.

**Résultat attendu :** `sum_numbers(2, 3, 4)` renvoie `9`, une création de record conserve l'identifiant et les champs supplémentaires, et la somme jusqu'à `5` vaut `15`.
