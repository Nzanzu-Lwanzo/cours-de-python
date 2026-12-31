# 8. Bases de la programmation orientée objet

## Class and object : plan et objet fabriqué

Une **class** (« classe ») est un plan de fabrication, comme le dessin d'une maison. Un **object** (« objet ») est une maison concrète construite à partir de ce plan. On peut fabriquer plusieurs maisons différentes avec le même dessin.

## Object-oriented programming : programmation orientée objet

**Object-oriented programming**, souvent abrégé **OOP**, signifie « programmation orientée objet ». Elle organise le code autour d'objets représentant des concepts du programme.

Un objet est utile lorsqu'il associe :

- des données : par exemple `balance` pour un compte ;
- des opérations : par exemple `deposit()` pour ajouter de l'argent ;
- des règles : par exemple empêcher un dépôt négatif.

## Pourquoi une classe

Une classe décrit un type d'objet. Une instance représente un objet particulier.

```python
class Customer:
    def __init__(self, name, city):
        self.name = name
        self.city = city

    def presentation(self):
        return f"{self.name} habite à {self.city}"

customer = Customer("Awa", "Dakar")
print(customer.presentation())
```

- `class` déclare le type ;
- `__init__` initialise l'objet ;
- `self` désigne l'objet courant ;
- les méthodes sont des fonctions liées à l'objet.

## Attributs et méthodes

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

account = Account("Moussa", 100)
account.deposit(50)
print(account.balance)
```

## Héritage

L'héritage spécialise une classe :

```python
class PremiumAccount(Account):
    def __init__(self, owner, balance=0, cashback_rate=0.01):
        super().__init__(owner, balance)
        self.cashback_rate = cashback_rate
```

## Dataclass

Pour une structure de données simple, `dataclass` réduit le code :

```python
from dataclasses import dataclass

@dataclass
class SensorReading:
    sensor_id: str
    temperature: float
    humidity: float
```

Les classes sont fréquentes dans les packages, FastAPI et les modèles IA. On peut commencer à les utiliser sans maîtriser tous les mécanismes avancés.

## Exercices

1. Créer une classe `Product` avec `name`, `price` et `quantity`.
2. Ajouter une méthode `calculate_total()`.
3. Créer deux instances et afficher leur total.

**Résultat attendu :** pour un produit à 30 et 4 unités, `calculate_total()` renvoie `120`; pour un produit à 12.5 et 2 unités, elle renvoie `25.0`.
