# 13. Projet Machine Learning avec scikit-learn

## Vocabulaire

- instance : une ligne ou observation ;
- feature : une variable d'entrée ;
- target : variable à prédire ;
- entraînement : apprentissage sur des exemples ;
- test : vérification sur des exemples non utilisés.

## Pourquoi séparer les données

Un modèle peut apprendre les exemples presque par cœur. Il faut donc mesurer sa performance sur des observations qu'il n'a pas utilisées pendant l'entraînement.

Séparer les données n'est pas une étape optionnelle. Elle permet d'estimer ce que ferait le modèle sur de nouvelles observations.

## Préparer les données

```python
import pandas as pd
from sklearn.model_selection import train_test_split

data = pd.DataFrame({
    "size": [50, 60, 70, 80, 90, 100],
    "rooms": [2, 2, 3, 3, 4, 4],
    "price": [100, 120, 150, 170, 210, 230]
})

X = data[["size", "rooms"]]
y = data["price"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=42
)
```

`random_state` rend la séparation reproductible.

## Régression linéaire

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print(predictions)
```

## Évaluer

```python
from sklearn.metrics import mean_absolute_error, r2_score

print(mean_absolute_error(y_test, predictions))
print(r2_score(y_test, predictions))
```

- MAE : erreur moyenne absolue ;
- R2 : proportion de variance expliquée, à interpréter avec prudence.

## Classification simple

Pour prédire une catégorie, utiliser par exemple `LogisticRegression` :

```python
from sklearn.linear_model import LogisticRegression

classifier = LogisticRegression(max_iter=1000)
```

## Pipeline

Un pipeline compose les transformations et le modèle :

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipeline = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000)
)
```

Ne pas faire `fit` sur les données de test : cela provoquerait une fuite des données.

## Exercices

1. Charger ou créer un jeu de données de maisons.
2. Séparer features et target.
3. Diviser entraînement/test.
4. Entraîner une régression linéaire.
5. Calculer MAE et R2.

**Résultat attendu :** le modèle produit un tableau de prédictions, plus une MAE et un R2 affichés sous forme numérique, sans avoir appelé `fit` sur les données de test.
