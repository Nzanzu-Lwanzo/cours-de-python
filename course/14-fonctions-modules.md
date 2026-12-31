# 6. Fonctions, modules et packages

## Functions : une recette que l'on peut refaire

Une **function** (« fonction ») est une recette enregistrée sous un nom. On lui donne des ingrédients (les données), elle suit ses étapes et peut rendre un résultat.

## Functions : fonctions réutilisables

**Functions** signifie « fonctions ». Une fonction est une unité nommée qui reçoit éventuellement des données, exécute des instructions et renvoie éventuellement une valeur.

Une fonction sert à donner un nom à une opération, éviter les répétitions et tester une tâche isolée.

Une fonction contient généralement :

1. un nom ;
2. des paramètres ;
3. un corps indenté ;
4. éventuellement une valeur `return`.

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

Un package regroupe plusieurs modules. NumPy, Pandas et FastAPI sont des packages externes, c'est-à-dire des boîtes à outils ajoutées au Python de base. `pip` est le programme qui télécharge et installe ces outils ; l'installation dans le bon projet est expliquée dans [Méthode de projet](26-methode-projet.md).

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
