# 4. Chaînes de caractères et collections

## Collections : ranger plusieurs éléments ensemble

Une **collection** est un contenant pour plusieurs informations. Une liste ressemble à une rangée de casiers numérotés ; un dictionnaire ressemble à un carnet d'adresses où chaque nom mène à une information.

## Strings, sequences et collections

**String** signifie « chaîne de caractères ». Une chaîne est une séquence ordonnée de caractères. Elle sert à représenter du texte : prénom, ville, phrase ou identifiant.

**Sequence** signifie « séquence ». Une séquence possède des éléments placés dans un ordre, avec une position permettant d'accéder à chacun.

**Collection** signifie « collection ». Une collection est un ensemble d'éléments manipulés ensemble. Une liste, un tuple, un dictionnaire et un ensemble sont des collections, mais ils ne se comportent pas exactement de la même façon.

## Chaînes

```python
word = "DataScience"
print(word.lower())
print(word.upper())
print(word.replace("Data", "Machine"))
print(len(word))
```

Une chaîne est indexée à partir de zéro :

```python
print(word[0])   # D
print(word[-1])  # e
print(word[0:4]) # Data
```

## Listes

Une liste contient plusieurs valeurs ordonnées :

```python
temperatures = [24, 26, 23, 29]
temperatures.append(28)
temperatures[0] = 25
print(temperatures)
```

Méthodes utiles : `append`, `remove`, `pop`, `sort`, `count`.

## Tuples

Un tuple ressemble à une liste, mais ne peut pas être modifié :

```python
coordinates = (14.6937, -17.4441)
latitude, longitude = coordinates
```

## Dictionnaires

Un dictionnaire associe des clés à des valeurs :

```python
customer = {
    "name": "Awa",
    "age": 34,
    "city": "Dakar"
}

print(customer["name"])
customer["age"] = 35
```

## Ensembles

Un ensemble élimine les doublons :

```python
languages = {"Python", "SQL", "Python"}
print(languages)  # {'Python', 'SQL'} dans un ordre non garanti
```

## Collection vide

```python
items = []
record = {}
```

## Exercices

1. Créer une liste de cinq températures.
2. Créer un dictionnaire contenant `name`, `scores` et `city`.
3. Ajouter une température à la liste.
4. Afficher la moyenne des températures avec `sum()` et `len()`.

**Résultat attendu :** pour `[18, 20, 22, 21, 19]`, l'affichage de la moyenne est `20.0` et le dictionnaire contient les trois clés demandées.
