# Dataclass, Enum, SOLID et exceptions métier

## Dataclass and Enum : ranger des fiches et choisir un état

Une **dataclass** est un plan pratique pour fabriquer des objets qui servent surtout à ranger des informations. Une **Enum** est une petite liste fermée de choix nommés, comme les feux de circulation : rouge, orange ou vert, sans inventer un quatrième feu par erreur.

## Dataclass, Enum and SOLID principles

**Dataclass** signifie « classe de données ». Elle réduit le code nécessaire pour stocker des données et générer automatiquement des méthodes utiles.

**Enum** signifie « énumération ». Elle représente un nombre limité de valeurs nommées.

**SOLID principles** signifie « principes SOLID ». Ils forment cinq lignes directrices visant à rendre les conceptions orientées objet plus faciles à maintenir.

## Dataclass

Une dataclass réduit le code pour une structure de données :

```python
from dataclasses import dataclass

@dataclass
class SensorReading:
    sensor_id: str
    temperature: float
    humidity: float
```

Elle génère automatiquement `__init__`, `__repr__` et une comparaison basée sur les valeurs.

## Valeurs par défaut

```python
@dataclass
class Settings:
    confidence_threshold: float = 0.5
    debug: bool = False
```

Une valeur mutable doit utiliser `field(default_factory=...)`.

```python
from dataclasses import field

@dataclass
class Batch:
    readings: list[SensorReading] = field(default_factory=list)
```

## Enum

Une enum représente un nombre limité d'états :

```python
from enum import Enum

class ModelStatus(Enum):
    TRAINING = "training"
    READY = "ready"
    FAILED = "failed"
```

## Principes SOLID

- Responsabilité unique : une classe possède un rôle principal ;
- Ouvert/fermé : étendre sans modifier une classe stable ;
- Substitution : une sous-classe respecte le contrat du parent ;
- Ségrégation : préférer plusieurs petites interfaces ;
- Inversion des dépendances : dépendre d'abstractions.

Pour débuter, retenir surtout la responsabilité unique. Un service ne doit pas mélanger accès réseau, nettoyage, entraînement et affichage sans besoin.

## Exceptions métier

```python
class InvalidDatasetError(Exception):
    pass

def validate_rows(row_count):
    if row_count == 0:
        raise InvalidDatasetError("Le jeu de données est vide")
```

## Exercices

1. Créer une dataclass `House` avec `size`, `rooms` et `price`.
2. Créer une enum de trois statuts de modèle.
3. Créer une exception levée pour un jeu de données vide.

**Résultat attendu :** la dataclass affiche ses trois champs, les statuts possèdent des noms et valeurs, et un nombre de lignes égal à zéro déclenche une exception métier.
