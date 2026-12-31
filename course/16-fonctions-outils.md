# Lambda, générateurs, décorateurs et annotations

## Petits outils autour d'une fonction

Une **lambda** est une petite fonction jetable, un **generator** (« générateur ») donne les résultats un par un, un **decorator** (« décorateur ») ajoute une étape autour d'une fonction, et les **type hints** (« indications de type ») sont des étiquettes qui expliquent quels genres de valeurs sont attendus.

## Lambda, generator, decorator and type hints

**Lambda** signifie « fonction lambda ». C'est une fonction anonyme courte souvent utilisée comme argument temporaire.

**Generator** signifie « générateur ». Il produit les valeurs une à une, seulement lorsqu'elles sont demandées.

**Decorator** signifie « décorateur ». Il enveloppe une fonction pour ajouter un comportement sans modifier son corps principal.

**Type hints** signifie « indications de type ». Elles documentent les types attendus dans le code et peuvent être analysées par des outils externes.

## Lambda

Une lambda est une petite fonction anonyme :

```python
double = lambda value: value * 2
print(double(5))
```

Elle est utile avec `sorted`, `map` ou `filter`, mais une fonction nommée reste préférable pour une logique complexe.

## Générateurs

Une fonction générateur utilise `yield` et produit les valeurs une à une :

```python
def read_numbers(limit):
    number = 0
    while number < limit:
        yield number
        number += 1

for number in read_numbers(5):
    print(number)
```

Les générateurs peuvent éviter de conserver toute une grande liste en mémoire.

## Itérateur paresseux

`range()` est lui aussi lazy : il ne construit pas chaque entier avant d'être nécessaire.

```python
values = (number ** 2 for number in range(1000000))
print(next(values))
```

## Décorateurs

Un décorateur enveloppe une fonction pour ajouter un comportement.

```python
import time

def measure_time(function):
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = function(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"Durée : {elapsed:.6f} s")
        return result
    return wrapper

@measure_time
def calculate_total(values):
    return sum(values)
```

FastAPI utilise beaucoup cette idée avec `@app.get(...)`.

## Type hints

Les annotations décrivent les types attendus :

```python
def calculate_average(values: list[float]) -> float:
    return sum(values) / len(values)
```

Les annotations servent aux éditeurs, aux vérificateurs statiques et à Pydantic. Elles ne garantissent pas automatiquement les types à l'exécution.

## Exercices

1. Créer une lambda retournant le carré d'un nombre.
2. Créer un générateur lisant des nombres pairs.
3. Ajouter des annotations à une fonction de moyenne.

**Résultat attendu :** la lambda donne `81` pour `9`, le générateur produit `0, 2, 4, 6...`, et la fonction annotée accepte une liste numérique puis renvoie un float.
