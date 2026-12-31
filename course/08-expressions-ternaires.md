# Expressions conditionnelles ternaires

## Choisir une valeur simplement

Une **conditional expression** (« expression conditionnelle ») choisit une valeur parmi deux. C'est une petite question à deux réponses, pratique quand les deux choix tiennent dans une ligne.

## Conditional expression

**Conditional expression** signifie « expression conditionnelle ». Elle produit une valeur choisie selon une condition. Elle diffère de l'**if statement**, qui exécute un bloc ou un autre.

## Principe

Une expression ternaire sélectionne une valeur en une ligne :

```python
score = 15
status = "Réussi" if score >= 10 else "Échec"
print(status)
```

Sa forme générale est :

```python
valeur_si_vrai if condition else valeur_si_faux
```

## Exemple avec entrée

```python
temperature = 32
label = "canicule" if temperature >= 35 else "chaleur"
print(label)
```

## Quand l'utiliser

Elle convient à une décision courte qui produit une valeur :

```python
discount = 0.15 if is_member else 0
```

Elle devient difficile à lire lorsqu'elle contient plusieurs conditions imbriquées.

À éviter :

```python
status = "A" if score >= 16 else "B" if score >= 12 else "C"
```

Mieux vaut utiliser `if/elif/else` pour trois catégories ou plus.

## Comparer les écritures

Équivalent long :

```python
if stock > 0:
    availability = "Disponible"
else:
    availability = "Indisponible"
```

Équivalent court :

```python
availability = "Disponible" if stock > 0 else "Indisponible"
```

## Exercices

1. Déterminer « Pair » ou « Impair » à partir d'un entier.
2. Déterminer si un âge est « Mineur » ou « Majeur ».
3. Donner un prix réduit de 10 % si le produit est en promotion, sinon son prix normal.

**Résultat attendu :** pour `7`, le résultat est `Impair`; pour `18`, `Majeur`; pour un produit à `100` en promotion, le prix est `90`.
