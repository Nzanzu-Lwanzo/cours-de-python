# 6. Fonctions, modules et packages

## Fonction

Une fonction regroupe une tâche réutilisable :

```python
def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(50, 3)
print(total)
```

Les paramètres sont les entrées. `return` renvoie une sortie.

## Valeurs par défaut

```python
def greeting(name, language="fr"):
    if language == "fr":
        return f"Bonjour {name}"
    return f"Hello {name}"
```

## Arguments nommés

```python
print(greeting(name="Awa", language="en"))
```

Ils rendent les appels plus lisibles.

## Module

Un module est un fichier `.py`. Exemple `statistics_tools.py` :

```python
def average(values):
    return sum(values) / len(values)
```

Import :

```python
from statistics_tools import average

print(average([10, 20, 30]))
```

## Packages

Un package regroupe plusieurs modules. NumPy, Pandas et FastAPI sont des packages externes installés avec `pip`.

```python
import numpy as np
import pandas as pd
```

Les alias abrègent les appels : ils sont des conventions communes, pas des règles imposées.

## Portée

Une variable locale existe dans la fonction. Une variable globale existe dans le module.

```python
tax_rate = 0.18  # globale

def add_tax(price):
    return price * (1 + tax_rate)
```

Préférer les paramètres et `return` pour rendre les fonctions prévisibles.

## Exercices

1. Écrire `calculate_average(values)`.
2. Écrire `classify_temperature(temperature)` qui renvoie `cold`, `warm` ou `hot` selon des seuils choisis.
3. Stocker les fonctions dans un module puis les importer.

**Résultat attendu :** `calculate_average([10, 20, 30])` renvoie `20.0`; `classify_temperature(35)` renvoie une chaîne correspondant au seuil élevé choisi.
