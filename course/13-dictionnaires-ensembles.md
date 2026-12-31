# Dictionnaires, ensembles et compréhensions

## Dictionary et set : deux sortes de paniers

Un **dictionary** (« dictionnaire ») est comme un carnet où une étiquette retrouve une information, par exemple `name` retrouve `"Awa"`. Un **set** (« ensemble ») est comme un panier qui ne garde qu'une seule copie de chaque objet.

## Dictionary, set and comprehension

**Dictionary** signifie « dictionnaire ». Chaque élément associe une clé à une valeur. **Key** signifie « clé » et **value** signifie « valeur ».

**Set** signifie « ensemble ». Il sert aux valeurs uniques, aux intersections et aux différences.

**Comprehension** signifie « compréhension ». C'est une syntaxe compacte qui construit une nouvelle collection en parcourant une source.

## Dictionnaire

Un dictionnaire associe une clé unique à une valeur.

```python
customer = {
    "name": "Awa",
    "age": 34,
    "city": "Dakar"
}
```

Accès sécurisé :

```python
print(customer.get("email", "Non renseigné"))
```

`get()` évite une exception si la clé est absente.

## Parcours

```python
for key, value in customer.items():
    print(key, value)
```

Les clés peuvent être parcourues avec `keys()` et les valeurs avec `values()`.

## Dictionnaire et Data Science

Un dictionnaire peut représenter une observation :

```python
observation = {
    "size": 80,
    "rooms": 3,
    "price": 150
}
```

Pandas peut convertir une liste de dictionnaires en DataFrame.

## Compréhensions

```python
squares = [number ** 2 for number in range(1, 6)]
```

```python
even_squares = {
    number: number ** 2
    for number in range(1, 6)
    if number % 2 == 0
}
```

## Ensembles

Un ensemble contient des valeurs uniques sans ordre garanti.

```python
languages = {"Python", "SQL", "Python"}
print(languages)
```

Opérations utiles :

```python
python_users = {"Awa", "Moussa", "Aïcha"}
sql_users = {"Moussa", "Jean"}

print(python_users & sql_users)
print(python_users | sql_users)
print(python_users - sql_users)
```

- `&` intersection ;
- `|` union ;
- `-` différence.

## Exercices

1. Construire un dictionnaire représentant une maison.
2. Extraire le prix avec `get()`.
3. Construire un dictionnaire carré pour les nombres pairs de 1 à 10.
4. Trouver les clients présents dans deux ensembles.

**Résultat attendu :** le dictionnaire contient les quatre clés choisies, l'affichage de prix utilise une valeur par défaut si absente, les carrés sont limités aux nombres pairs, et l'intersection est exacte.
