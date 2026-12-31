# Tests unitaires avec pytest

## Test : vérifier une promesse

Un **test** est une petite vérification automatique. Comme goûter une soupe pour savoir si elle est salée comme prévu, on donne une entrée à une fonction et on vérifie que sa réponse est correcte.

## Unit testing and assertions

**Unit testing** signifie « test unitaire ». Un test vérifie automatiquement qu'une petite unité de code produit le résultat attendu.

**Assertion** signifie « assertion ». Une instruction `assert` vérifie une condition. Si elle est fausse, pytest signale précisément l'échec.

## Pourquoi tester

Un test vérifie automatiquement qu'une fonction respecte une règle.

Créer `analytics.py` :

```python
def calculate_total(price, quantity):
    if price < 0 or quantity < 0:
        raise ValueError("Les valeurs doivent être positives")
    return price * quantity
```

Créer `test_analytics.py` :

```python
import pytest
from analytics import calculate_total

def test_calculate_total():
    assert calculate_total(50, 3) == 150

def test_negative_value():
    with pytest.raises(ValueError):
        calculate_total(-10, 2)
```

## Exécuter

```bash
pytest -v
```

Le suffixe `test_` identifie les modules et fonctions testées.

## Arrange, Act, Assert

- Arrange : préparer les données ;
- Act : appeler la fonction ;
- Assert : vérifier le résultat.

```python
def test_average():
    values = [10, 20, 30]
    result = sum(values) / len(values)
    assert result == 20
```

## Paramétrer

```python
@pytest.mark.parametrize(
    ("price", "quantity", "expected"),
    [(10, 2, 20), (12.5, 4, 50), (0, 5, 0)]
)
def test_total(price, quantity, expected):
    assert calculate_total(price, quantity) == expected
```

## Fixtures

Une fixture prépare une ressource réutilisable :

```python
@pytest.fixture
def customer_data():
    return {"name": "Awa", "age": 34}

def test_customer(customer_data):
    assert customer_data["name"] == "Awa"
```

## Exercices

1. Tester une moyenne normale.
2. Tester une liste vide.
3. Tester une fonction avec plusieurs valeurs paramétrées.

**Résultat attendu :** pytest affiche tous les tests réussis, les cas attendus échouent seulement si la fonction produit une mauvaise valeur, et une liste vide déclenche une exception attendue.
