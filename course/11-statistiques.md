# 12. Statistiques et probabilités utiles

## Mesurer une tendance centrale

- moyenne : somme divisée par le nombre de valeurs ;
- médiane : valeur centrale après tri ;
- mode : valeur la plus fréquente.

```python
import numpy as np

values = np.array([10, 12, 12, 20, 100])
print(values.mean())
print(np.median(values))
```

La moyenne peut être fortement influencée par une valeur extrême.

## Mesurer la dispersion

- variance : moyenne des écarts au carré ;
- écart-type : racine carrée de la variance ;
- intervalle : maximum moins minimum.

```python
print(values.var())
print(values.std())
print(np.ptp(values))
```

## Corrélation

La corrélation mesure une relation linéaire, sans prouver une causalité :

```python
size = np.array([50, 60, 70, 80])
price = np.array([100, 120, 145, 170])

print(np.corrcoef(size, price)[0, 1])
```

## Probabilité

Une probabilité est comprise entre 0 et 1 :

```python
favorable = 2
possible = 6
probability = favorable / possible
print(probability)
```

## Distribution normale

Une variable normale est souvent représentée par une courbe en cloche. Sa moyenne la place au centre.

```python
from numpy.random import default_rng

rng = default_rng(42)
measurements = rng.normal(loc=170, scale=10, size=1000)
```

## Entraînement et données

Avant un modèle :

1. définir une cible ;
2. vérifier les valeurs manquantes ;
3. contrôler les données aberrantes ;
4. conserver des données de test ;
5. choisir une mesure adaptée.

## Exercices

1. Calculer moyenne, médiane et écart-type d'une liste de ventes.
2. Déterminer si une médiane et une moyenne diffèrent beaucoup.
3. Calculer la corrélation entre taille d'un logement et son prix.

**Résultat attendu :** pour `[10, 12, 12, 20, 100]`, la médiane est `12.0`, et l'écart entre moyenne et médiane doit être clairement identifié comme indicateur d'une valeur extrême.
