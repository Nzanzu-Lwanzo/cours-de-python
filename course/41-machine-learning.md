# Machine Learning 1 : premier modèle complet

## Machine learning : apprendre à partir d'exemples

**Machine learning** (« apprentissage automatique ») consiste à montrer des exemples à un programme pour qu'il apprenne un motif. Comme apprendre à reconnaître un chat après avoir vu plusieurs photos annotées, le programme utilise des exemples connus pour faire une estimation sur un nouvel exemple.

Le modèle ne pense pas comme une personne et ses réponses peuvent être fausses : il faut vérifier ses résultats avec des exemples qu'il n'a pas vus.

## Qu'est-ce qu'un modèle

Un modèle apprend une relation entre des variables d'entrée, appelées features, et une variable de sortie, appelée cible ou target.

Exemple :

- features : surface, nombre de pièces ;
- target : prix ;
- observations : maisons du jeu de données.

Le modèle ne « comprend » pas les maisons. Il recherche des paramètres numériques permettant de réduire une mesure d'erreur.

## Apprentissage supervisé

L'apprentissage supervisé fournit des observations avec la réponse attendue.

Deux grandes familles :

- régression : prédire un nombre ;
- classification : prédire une catégorie.

Exemples :

- prix d'une maison : régression ;
- spam/non spam : classification ;
- fraude/non fraude : classification ;
- température demain : régression.

## Jeu de données

```python
import pandas as pd

data = pd.DataFrame({
    "size": [50, 60, 70, 80, 90, 100],
    "rooms": [2, 2, 3, 3, 4, 4],
    "price": [100, 120, 150, 170, 210, 230]
})

print(data)
```

Chaque ligne est une observation. Chaque colonne est une variable.

## Features et target

```python
X = data[["size", "rooms"]]
y = data["price"]
```

`X` contient généralement une table 2D. `y` contient le vecteur cible.

Ne pas inclure la cible dans `X`, sinon le modèle apprend directement la réponse.

## Séparer entraînement et test

```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.33,
    random_state=42
)
```

Cette opération crée quatre tableaux :

- `X_train` : features utilisées pour apprendre ;
- `y_train` : réponses utilisées pour apprendre ;
- `X_test` : features conservées pour la vérification ;
- `y_test` : vraies réponses utilisées pour la vérification.

`test_size=0.33` réserve environ 33 % des lignes.

`random_state=42` rend la séparation reproductible. Il ne garantit pas une qualité supérieure.

## Vérifier les formes

```python
print(X_train.shape)
print(X_test.shape)
print(y_train.shape)
print(y_test.shape)
```

Les nombres de lignes doivent correspondre :

- `X_train.shape[0] == y_train.shape[0]` ;
- `X_test.shape[0] == y_test.shape[0]`.

## Modèle de régression linéaire

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)
```

`fit` apprend les paramètres du modèle à partir de `X_train` et `y_train`.

Pour deux variables, le modèle apprend une équation approchée :

```text
price = coefficient_size * size
      + coefficient_rooms * rooms
      + intercept
```

## Inspecter les paramètres

```python
print(model.coef_)
print(model.intercept_)
```

`coef_` contient un coefficient par feature. `intercept_` contient la constante.

Ces paramètres ne doivent pas être interprétés comme une causalité sans hypothèses supplémentaires.

## Faire une prédiction

```python
predictions = model.predict(X_test)
print(predictions)
```

Chaque ligne de `X_test` produit une valeur dans `predictions`.

Nouvelle maison :

```python
new_house = pd.DataFrame({
    "size": [75],
    "rooms": [3]
})

print(model.predict(new_house))
```

Les noms de colonnes doivent être identiques à ceux utilisés pendant `fit`.

## MAE

MAE signifie erreur absolue moyenne.

```python
from sklearn.metrics import mean_absolute_error

mae = mean_absolute_error(y_test, predictions)
print(mae)
```

Pour chaque ligne :

1. calculer `prédiction - vraie valeur` ;
2. prendre sa valeur absolue ;
3. faire la moyenne.

Une MAE de 10 signifie une erreur moyenne absolue de 10 unités de prix.

## R2

```python
from sklearn.metrics import r2_score

r2 = r2_score(y_test, predictions)
print(r2)
```

R2 compare le modèle à une prédiction constante égale à la moyenne. Le coefficient peut être négatif sur un modèle mauvais.

R2 n'est pas une probabilité. Il ne signifie pas « 80 % de chances que le modèle soit exact ».

## RMSE

```python
import numpy as np
from sklearn.metrics import mean_squared_error

rmse = np.sqrt(mean_squared_error(y_test, predictions))
print(rmse)
```

RMSE pénalise davantage les grandes erreurs grâce aux carrés.

## Data leakage

Ne jamais utiliser les données de test pour :

- choisir les valeurs moyennes utilisées dans un imputer ;
- normaliser ;
- sélectionner les meilleures features ;
- choisir les meilleurs hyperparamètres ;
- entraîner le modèle final.

Toute donnée du test intégrée à l'entraînement gonfle artificiellement les résultats.

## Exercices

1. Construire un jeu de données de maisons.
2. Séparer features et target.
3. Vérifier les formes.
4. Diviser entraînement/test.
5. Entraîner une régression linéaire.
6. Prédire une maison inconnue.
7. Calculer MAE, RMSE et R2.

**Résultat attendu :** quatre jeux cohérents sont produits, les prédictions correspondent au nombre de lignes testées, une nouvelle maison donne une valeur numérique, chaque métrique est calculée uniquement avec des données testées, et aucune fuite de données n'est visible.
