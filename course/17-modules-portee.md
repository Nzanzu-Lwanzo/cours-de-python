# Modules, packages et portée des variables

## Modules and packages : boîtes à outils de code

Un **module** est un fichier Python que l'on peut réutiliser. Un **package** est un dossier qui rassemble plusieurs modules, comme une boîte qui contient plusieurs outils. La **scope** (« portée ») indique depuis quelles parties du programme un nom est visible.

## Modules, packages and scope

**Module** signifie « module ». Un module est un fichier `.py` contenant du code importable.

**Package** signifie « paquet ». Un package regroupe plusieurs modules dans une structure de dossiers.

**Scope** signifie « portée ». La portée indique les zones du code où un nom est accessible.

## Module

Un module est un fichier Python.

```python
# statistics_tools.py
def average(values):
    return sum(values) / len(values)
```

Depuis un autre fichier :

```python
from statistics_tools import average
print(average([10, 20, 30]))
```

## Importer un module

```python
import statistics_tools
print(statistics_tools.average([10, 20]))
```

L'alias raccourcit l'appel :

```python
import statistics_tools as stats
```

## Package

Un package regroupe plusieurs modules dans un dossier contenant généralement `__init__.py`.

```text
analytics/
  __init__.py
  cleaning.py
  statistics.py
```

Import :

```python
from analytics.statistics import average
```

## Variable globale

Une variable globale appartient au module :

```python
tax_rate = 0.18
```

Une fonction peut la lire, mais il vaut mieux la passer en paramètre.

## Variable locale

```python
def calculate_tax(amount):
    tax_rate = 0.18
    return amount * tax_rate
```

`tax_rate` existe uniquement pendant l'exécution de la fonction.

## Règle LEGB

Python cherche une variable dans cet ordre :

1. Local ;
2. Enclosing, fonction englobante ;
3. Global ;
4. Built-in.

## __name__

```python
if __name__ == "__main__":
    print("Exécution directe")
```

Ce bloc s'exécute uniquement lorsque le fichier est lancé directement, pas lorsqu'il est importé.

## Exercices

1. Créer `analytics.py` contenant une moyenne.
2. Importer la fonction depuis un autre fichier.
3. Observer la différence entre une variable locale et globale.
4. Ajouter un bloc `__name__ == "__main__"`.

**Résultat attendu :** l'import affiche une moyenne, le code principal s'exécute seulement dans le fichier principal, et aucune variable locale n'est accessible à l'extérieur.
