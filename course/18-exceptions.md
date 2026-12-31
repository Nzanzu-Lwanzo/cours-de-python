# Exceptions : try, except, else et finally

## Exceptions : le signal d'alerte du programme

Une **exception** est un signal que Python envoie quand une action ne peut pas se dérouler normalement. C'est comme une alarme : « je ne peux pas transformer ce mot en nombre ». `try` dit « essaie », et `except` dit « si cette alarme arrive, voici quoi faire ». La notion a été rencontrée dans [le chapitre de démarrage](00-demarrer.md#lire-une-trace-derreur).

## Exceptions and exception handling

**Exception** signifie « exception ». C'est un objet représentant une erreur ou un comportement exceptionnel pendant l'exécution.

**Exception handling** signifie « gestion des exceptions ». Le programme utilise `try` pour surveiller un bloc, `except` pour gérer un type précis, `else` pour agir uniquement sans erreur et `finally` pour exécuter une logique finale.

## Lire une erreur

Une exception interrompt normalement le programme.

```python
number = int("texte")
```

## Capturer une exception

```python
try:
    number = int(input("Entier : "))
except ValueError:
    print("Saisie invalide")
```

Le bloc `except` ne s'exécute que si une exception du type indiqué survient.

## Plusieurs exceptions

```python
try:
    value = data["score"]
except KeyError:
    print("Clé absente")
except TypeError:
    print("Structure invalide")
```

Ne pas utiliser `except Exception` lorsque une exception plus précise peut être utilisée.

## else

Le bloc `else` s'exécute lorsqu'aucune exception n'est levée :

```python
try:
    number = int(input("Entier : "))
except ValueError:
    print("Saisie invalide")
else:
    print("Nombre accepté")
```

## finally

`finally` s'exécute dans tous les cas :

```python
try:
    file = open("report.txt", "r", encoding="utf-8")
except FileNotFoundError:
    print("Fichier absent")
finally:
    print("Lecture terminée")
```

Avec `with`, Python ferme mieux le fichier :

```python
with open("report.txt", "r", encoding="utf-8") as file:
    content = file.read()
```

## Lever une exception

```python
def calculate_average(values):
    if not values:
        raise ValueError("La liste ne doit pas être vide")
    return sum(values) / len(values)
```

## Exercices

1. Demander une division à l'utilisateur.
2. Gérer une saisie non numérique.
3. Gérer une division par zéro.
4. Afficher un message dans `finally`.

**Résultat attendu :** une saisie invalide affiche un message précis, zéro affiche une erreur de division, et les opérations réussies affichent le quotient.
