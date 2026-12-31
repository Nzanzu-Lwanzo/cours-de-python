# 5. Boucles et itérations

## Loops : répéter sans recopier

Une **loop** (« boucle ») répète des instructions. Imagine une liste de devoirs : au lieu d'écrire « vérifier ce devoir » dix fois, on donne la consigne une fois et le programme la répète pour chaque élément.

## Loops : ce que signifie boucle

**Loops** signifie « boucles ». Une boucle est une structure qui répète une séquence d'instructions.

Elle sert lorsque une même opération doit être appliquée à plusieurs observations : vérifier chaque vente, lire chaque ligne, transformer chaque température ou envoyer chaque e-mail.

Il faut toujours distinguer trois éléments :

1. les données parcourues ;
2. l'instruction qui s'exécute à chaque tour ;
3. la règle qui indique quand arrêter.

## Boucle `for`

Une boucle répète des instructions pour chaque élément :

```python
sales = [120, 90, 175]

for amount in sales:
    print(amount)
```

Avec `range()` :

```python
for number in range(1, 6):
    print(number)
```

`range(1, 6)` produit 1 à 5.

## Parcourir un dictionnaire

```python
customer = {"name": "Awa", "city": "Dakar"}

for key, value in customer.items():
    print(key, ":", value)
```

## Boucle `while`

Elle continue tant que sa condition est vraie :

```python
attempt = 1

while attempt <= 3:
    print("Tentative", attempt)
    attempt += 1
```

Attention à toujours faire évoluer la condition : sinon la boucle ne s'arrête jamais.

## `break` et `continue`

```python
for number in range(1, 10):
    if number == 3:
        continue
    if number == 6:
        break
    print(number)
```

## Exemple réel : moyenne

```python
temperatures = [24, 26, 23, 29]
total = 0

for temperature in temperatures:
    total += temperature

average = total / len(temperatures)
print(average)
```

## Compréhensions

Une compréhension crée une liste en une expression :

```python
temperatures = [24, 26, 23, 29]
celsius_to_fahrenheit = [(t * 9 / 5) + 32 for t in temperatures]
```

## Exercices

1. Parcourir une liste de prix et afficher uniquement les prix supérieurs ou égaux à 100.
2. Compter le nombre de valeurs paires dans une liste.
3. Créer une nouvelle liste contenant le carré de chaque nombre.

**Résultat attendu :** avec `[45, 100, 80, 125]`, les prix affichés sont `100` et `125`, le nombre de valeurs paires est `2` pour `[1, 2, 3, 4]`, et les carrés sont `[1, 4, 9, 16]`.
