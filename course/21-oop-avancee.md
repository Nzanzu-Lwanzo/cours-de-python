# Attributs, propriétés, héritage et classes abstraites

## Inheritance and property : réutiliser un plan

L'**inheritance** (« héritage ») permet de créer un plan spécialisé à partir d'un plan existant : une voiture de course garde les éléments d'une voiture normale et ajoute des particularités. Une **property** (« propriété ») est une porte contrôlée pour lire ou modifier une information de l'objet.

## Properties, inheritance and abstraction

**Property** signifie « propriété ». Elle fournit une interface contrôlée pour lire ou modifier un attribut.

**Inheritance** signifie « héritage ». Une sous-classe reçoit les données et comportements d'une classe parente.

**Abstraction** signifie « abstraction ». Elle décrit une interface ou un contrat commun sans fournir nécessairement toute l'implémentation.

## Attribut privé

Python utilise `_balance` pour indiquer qu'un attribut est interne.

```python
class Account:
    def __init__(self, balance):
        self._balance = balance
```

Le préfixe `_` est une convention. Python n'empêche pas directement l'accès.

## Propriété

Une propriété contrôle la lecture ou l'écriture :

```python
class Account:
    def __init__(self, balance):
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, amount):
        if amount < 0:
            raise ValueError("Le solde ne peut pas être négatif")
        self._balance = amount
```

L'appel reste naturel : `account.balance = 100`.

## Héritage

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

class PremiumAccount(BankAccount):
    def deposit(self, amount):
        super().deposit(amount)
        self.balance += amount * 0.01
```

`super()` appelle l'implémentation parente.

## Classe abstraite

Une classe abstraite décrit une interface commune :

```python
from abc import ABC, abstractmethod

class DataLoader(ABC):
    @abstractmethod
    def load(self, path):
        pass
```

Une sous-classe doit implémenter `load()` pour être instanciable.

## Exceptions personnalisées

```python
class InsufficientBalanceError(Exception):
    pass
```

Les exceptions nommées rendent les cas métier faciles à capturer.

## Exercices

1. Créer une propriété protégeant un solde positif.
2. Créer une classe enfant ajoutant une remise.
3. Ajouter une classe abstraite `Predictor`.

**Résultat attendu :** une valeur négative déclenche une exception, la classe enfant applique son comportement supplémentaire, et une classe abstraite impose la méthode demandée à ses descendants.
