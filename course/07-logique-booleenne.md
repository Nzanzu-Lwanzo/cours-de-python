# Opérateurs logiques et valeurs de vérité

## Boolean : une réponse oui ou non

**Boolean** (« booléen ») est le nom d'une valeur qui ne peut être que `True` (« vrai ») ou `False` (« faux »). C'est comme un interrupteur : il est dans un état ou dans l'autre, et le programme utilise cet état pour décider quoi faire.

## and

`and` renvoie `True` seulement si toutes les conditions sont vraies.

```python
age = 22
has_license = True

can_drive = age >= 18 and has_license
print(can_drive)
```

## or

`or` renvoie `True` si au moins une condition est vraie.

```python
is_admin = True
is_owner = False
can_edit = is_admin or is_owner
print(can_edit)
```

## not

`not` inverse une valeur.

```python
is_closed = False
print(not is_closed)
```

## Priorité

Les parenthèses évitent les ambiguïtés :

```python
has_access = (age >= 18) and (has_license or is_admin)
```

## Truthy et falsy

Python considère certaines valeurs comme vraies ou fausses hors d'une comparaison booléenne :

```python
print(bool(False))
print(bool(None))
print(bool(0))
print(bool(""))
print(bool([]))
print(bool("données"))
```

Les valeurs `0`, `None`, `""`, `[]`, `{}` et `False` sont généralement falsy.

Pour tester une liste non vide :

```python
scores = []

if scores:
    print("Données disponibles")
else:
    print("Aucune donnée")
```

## Changement court-circuit

Python peut arrêter l'évaluation dès que le résultat est connu :

```python
file = None

if file is not None and file.exists():
    print("Fichier trouvé")
```

Si `file is None`, le second membre n'est pas évalué.

## Comparer avec is

Utiliser `is` pour `None` :

```python
value = None

if value is None:
    print("Valeur absente")
```

Utiliser `==` pour les valeurs :

```python
if quantity == 0:
    print("Stock vide")
```

## Exercices

1. Un client reçoit une remise si son montant est supérieur ou égal à 100 et qu'il est membre.
2. Afficher « Stock indisponible » si `stock` vaut zéro ou si `is_active` vaut `False`.
3. Tester une liste vide avec son caractère truthy/falsy.

**Résultat attendu :** avec `amount = 120`, `is_member = True`, la remise est accordée; avec `stock = 0`, le stock est indisponible; une liste vide rend la condition falsy.
