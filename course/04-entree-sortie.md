# Saisie utilisateur et affichage formaté

## Input et output : recevoir et montrer une information

**Input** (« entrée ») est une information qui arrive au programme. **Output** (« sortie ») est une information que le programme montre ou renvoie. C'est comme poser une question et écouter la réponse.

## Input, output and formatted strings

**Input** signifie « saisie ». Une donnée d'entrée vient de l'utilisateur, d'un fichier, d'une API ou d'un autre système.

**Output** signifie « sortie ». Une donnée de sortie est affichée, stockée ou renvoyée.

**Formatted string** signifie « chaîne formatée ». Une f-string combine du texte fixe et des expressions dont les valeurs sont insérées.

## print

La fonction `print()` affiche une ou plusieurs valeurs dans le terminal.

```python
name = "Awa"
age = 34
print(name)
print(name, age)
print(name, age, sep=" | ")
```

`sep` change le séparateur entre les arguments.

## input

`input()` affiche une invite et attend une réponse de l'utilisateur.

```python
name = input("Votre nom : ")
print("Bonjour", name)
```

Toute saisie est une chaîne (`str`) :

```python
age_text = input("Votre âge : ")
print(type(age_text))
```

## Conversion après saisie

```python
age_text = input("Votre âge : ")
age = int(age_text)
print(age + 1)
```

Si l'utilisateur saisit autre chose qu'un entier, `int()` déclenche `ValueError`. Dans un programme réel, il faut gérer l'erreur :

```python
try:
    age = int(input("Votre âge : "))
except ValueError:
    print("Veuillez saisir un nombre entier")
```

## F-strings

Une f-string insère une expression dans du texte :

```python
name = "Moussa"
sales = 1250
print(f"{name} a réalisé {sales} € de ventes")
```

Les f-strings peuvent aussi contrôler les décimales :

```python
average = 17.456
print(f"Moyenne : {average:.2f}")
```

Le format `.2f` affiche deux décimales.

## Format d'entrée pour un modèle

Une saisie doit être validée avant d'être utilisée :

```python
temperature_text = input("Température : ")
temperature = float(temperature_text)

if temperature < -273.15:
    print("Température physiquement impossible")
else:
    print(f"Température enregistrée : {temperature:.1f} °C")
```

## Exercices

1. Demander le nom d'un produit.
2. Demander son prix et sa quantité.
3. Convertir les saisies en `float` et `int`.
4. Afficher le total avec deux décimales.

**Résultat attendu :** pour `Clavier`, `25.5` et `3`, l'affichage contient `76.50` comme montant total.
