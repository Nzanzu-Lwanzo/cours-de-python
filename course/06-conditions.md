# 3. Conditions et logique

## Condition : un croisement de chemins

Une **condition** est une question dont la réponse est vraie ou fausse. Le programme peut alors choisir une route, comme à un croisement : « s'il pleut, prends le parapluie ; sinon, laisse-le à la maison ».

## Conditionals et branches : les notions anglaises

**Conditionals** signifie « instructions conditionnelles ». **Branching** signifie « ramification ». Une branche est un chemin d'exécution choisi selon une condition.

Le programme ne suit pas toujours toutes les lignes dans le même ordre. Avec une condition, il peut prendre un chemin précis.

```text
si la température est >= 35
    afficher "Canicule"
sinon si la température est >= 25
    afficher "Chaud"
sinon
    afficher "Température douce"
```

## Comparer des valeurs

```python
age = 20
print(age >= 18)
```

Opérateurs : `==`, `!=`, `<`, `<=`, `>`, `>=`.

## Prendre une décision

```python
temperature = 32

if temperature >= 35:
    print("Canicule")
elif temperature >= 25:
    print("Chaud")
else:
    print("Température douce")
```

L'indentation détermine les instructions appartenant à chaque bloc.

## Combiner des conditions

```python
age = 22
has_license = True

if age >= 18 and has_license:
    print("Autorisé")

if age < 18 or has_license is False:
    print("Conditions non réunies")
```

`and` exige les deux conditions vraies. `or` suffit qu'une condition soit vraie. `not` inverse une condition.

## Délimiter les valeurs manquantes

```python
score = None

if score is None:
    print("Score non disponible")
```

Pour les booléens, écrire `if is_valid:` plutôt que `if is_valid == True:`.

## Exemple réel

```python
balance = 450
purchase = 500

if balance >= purchase:
    print("Paiement accepté")
else:
    print("Solde insuffisant")
```

## Exercices

1. Demander une note entière entre 0 et 20.
2. Afficher « Excellent » à partir de 16, « Réussi » à partir de 10, sinon « À reprendre ».
3. Vérifier également que la note est comprise entre 0 et 20.

**Résultat attendu :**

- 18 -> `Excellent`
- 10 -> `Réussi`
- 7 -> `À reprendre`
- 21 -> `Note invalide`
