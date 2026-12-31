# 7. Fichiers, erreurs et qualité du code

## Files : ranger et relire des informations

Un **file** (« fichier ») est comme une feuille enregistrée dans l'ordinateur. On peut la relire plus tard, contrairement à une valeur qui reste seulement dans le programme en cours. Un **path** (« chemin ») est l'adresse qui indique où se trouve cette feuille.

## File handling et exceptions

**File handling** signifie « gestion des fichiers ». Python peut ouvrir un fichier, lire son contenu, écrire dedans et fermer la ressource.

**Exceptions** signifie « exceptions ». Une exception représente une situation inattendue pendant l'exécution. Elle peut être prévue, capturée et transformée en un message clair.

## Lire et écrire un fichier texte

```python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Première ligne\n")

with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)
```

Le bloc `with` ferme automatiquement le fichier.

## Lire un fichier CSV

CSV signifie « valeurs séparées par des virgules ». Pandas facilite cette opération :

```python
import pandas as pd

dataframe = pd.read_csv("sales.csv")
print(dataframe.head())
```

## Exceptions

Une exception est une erreur détectée pendant l'exécution :

```python
try:
    number = int(input("Nombre : "))
except ValueError:
    print("Veuillez saisir un entier")
```

Éviter de capturer toutes les exceptions sans raison. Garder le bloc `try` petit.

## Vérifier les chemins

```python
from pathlib import Path

path = Path("data/sales.csv")
if path.exists():
    print("Fichier trouvé")
else:
    print("Fichier absent")
```

## Écrire du code lisible

- utiliser des noms anglais précis ;
- respecter quatre espaces pour l'indentation ;
- séparer les responsabilités en fonctions ;
- ne pas dupliquer le même calcul ;
- utiliser des commentaires uniquement pour expliquer une règle peu évidente.

Les espaces autour des opérateurs améliorent la lecture :

```python
subtotal = price * quantity
```

## Exercices

1. Lire un fichier `temperatures.txt` contenant une température par ligne.
2. Ignorer une ligne non numérique avec `try/except`.
3. Écrire dans `summary.txt` le minimum, le maximum et la moyenne.

**Résultat attendu :** pour `18`, `20`, `texte`, `24`, le fichier résumé contient une moyenne de `20.666...`, un minimum de `18` et un maximum de `24`; aucune exception non gérée.
