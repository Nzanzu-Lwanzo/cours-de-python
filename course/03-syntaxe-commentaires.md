# Syntaxe, indentation et commentaires

## Syntax : les règles d'écriture

La **syntax** (« syntaxe ») est la grammaire de Python, comme les règles de construction des phrases. Une faute de syntaxe empêche Python de comprendre les instructions.

## Syntax : syntaxe et code structure

**Syntax** signifie « syntaxe ». La syntaxe est l'ensemble des règles définissant le texte acceptable par Python.

**Statement** signifie « instruction ». Une instruction demande une action : affecter une variable, afficher une valeur, prendre une décision ou appeler une fonction.

**Block** signifie « bloc ». Un bloc est un groupe d'instructions liées par indentation. Python utilise l'indentation au lieu d'accolades pour reconnaître les membres du bloc.

## Syntaxe

La syntaxe est l'ensemble des règles d'écriture du code. Une instruction simple occupe généralement une ligne.

```python
temperature = 24
print(temperature)
```

Python distingue les majuscules :

```python
customer = "Awa"
# print(Customer) -> NameError
```

Les chaînes utilisent des apostrophes simples ou des guillemets doubles :

```python
first_name = 'Awa'
last_name = "Ndiaye"
```

## Indentation

L'indentation indique quelles instructions appartiennent à une même structure. Une indentation standard contient quatre espaces.

```python
age = 20

if age >= 18:
    print("Majeur")
    print("Accès autorisé")
```

Si la deuxième ligne n'est pas indentée, elle ne fait pas partie du bloc `if`.

Ne mélangez pas tabulations et espaces.

## Commentaires

Un commentaire commence par `#` et est ignoré par Python.

```python
# Convertir les degrés Fahrenheit en Celsius
temperature_celsius = (86 - 32) * 5 / 9
```

Écrivez surtout des commentaires expliquant **pourquoi** une règle existe :

```python
# Les données historiques sont exprimées avant la dévaluation de 1994.
historical_sales = 120
```

Évitez les commentaires qui répètent le code :

```python
# Mauvais commentaire
count = count + 1  # ajoute 1 à count
```

## Blocs et ligne vide

Les lignes vides séparent les sections, mais ne remplacent pas l'indentation. Deux fonctions doivent être séparées par deux lignes dans un module.

```python
def calculate_subtotal(price, quantity):
    return price * quantity


def calculate_tax(amount, tax_rate):
    return amount * tax_rate
```

## PEP 8

PEP 8 est le guide de style Python le plus connu :

- noms simples en minuscules avec `_` ;
- deux lignes autour d'une définition de haut niveau ;
- espaces autour des opérateurs ;
- longueur de ligne raisonnable ;
- une instruction principale par ligne.

## Exercices

1. Écrire un bloc `if` correctement indenté.
2. Ajouter un commentaire explicatif sur une unité de mesure.
3. Vérifier qu'une erreur survient si la ligne du bloc n'est pas indentée.
4. Corriger l'erreur.

**Résultat attendu :** le programme affiche un message uniquement lorsque la condition est vraie, sans `IndentationError`.
