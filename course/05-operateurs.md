# Opérations arithmétiques et opérateurs d'affectation

## Operators : signes qui font agir les valeurs

Un **operator** (« opérateur ») est un signe comme `+` ou `*` qui indique quoi faire avec des valeurs. Ces valeurs sont les **operands** (« opérandes »). Dans `3 + 2`, l'ordinateur prend 3 et 2, puis applique l'addition.

## Operators, operands and precedence

**Operators** signifie « opérateurs ». Un opérateur est un symbole demandant une opération. `+`, `-`, `*`, `//`, `%` et `**` sont des opérateurs arithmétiques.

**Operands** signifie « opérandes ». Les opérandes sont les valeurs placées autour d'un opérateur. Dans `10 + 3`, `10` et `3` sont les opérandes.

**Precedence** signifie « priorité ». Elle indique quels calculs sont effectués en premier. Python calcule les puissances, puis les produits ou divisions, puis les additions ou soustractions. Les parenthèses modifient cette priorité.

## Opérateurs arithmétiques

```python
print(10 + 3)
print(10 - 3)
print(10 * 3)
print(10 / 3)
print(10 // 3)
print(10 % 3)
print(10 ** 3)
```

- `+` addition ;
- `-` soustraction ;
- `*` multiplication ;
- `/` division donnant un `float` ;
- `//` division entière ;
- `%` reste de la division ;
- `**` puissance.

Exemple réel :

```python
number_of_items = 11
items_per_box = 4

full_boxes = number_of_items // items_per_box
remaining_items = number_of_items % items_per_box
print(full_boxes, remaining_items)
```

## Priorité des opérateurs

Python applique les règles mathématiques : les puissances précèdent les multiplications, puis les additions.

```python
print(2 + 3 * 4)   # 14
print((2 + 3) * 4) # 20
```

Les parenthèses rendent une intention explicite et évitent les erreurs de priorité.

## Opérateurs d'affectation

```python
total = 100
total += 25
total -= 10
total *= 2
total /= 5
print(total)
```

Ces écritures sont des raccourcis :

```python
total = total + 25
```

## Exemple Data Science

```python
quantity = 3
price = 12.5
discount_rate = 0.10

subtotal = quantity * price
discount = subtotal * discount_rate
total = subtotal - discount

print(subtotal, discount, total)
```

## Précision des floats

Pour des comparaisons très précises, le format décimal peut être nécessaire :

```python
print(0.1 + 0.2 == 0.3)
```

Ce résultat peut surprendre. Pour les prix et les pourcentages, arrondir uniquement à l'affichage ou utiliser `Decimal`.

## Exercices

1. Calculer le reste de 101 articles emballés par boîte de 12.
2. Utiliser `+=` pour cumuler trois ventes.
3. Calculer un prix TTC à partir d'un prix HT et d'un taux.

**Résultat attendu :** il reste `5` articles après `8` boîtes, un cumul de ventes de `300` devient `360` après une vente de `60`, et un prix HT de `100` avec 20 % donne `120.0`.
