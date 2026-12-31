# Machine Learning 4 : projet complet

## End-to-end project : relier toutes les étapes

**End-to-end** signifie « du début à la fin ». Le projet suit les données depuis leur fichier d'origine jusqu'à la prédiction, comme suivre un colis depuis l'expéditeur jusqu'à la personne qui le reçoit.

## Objectif

Construire un pipeline reproductible capable de :

1. charger des données ;
2. nettoyer les valeurs ;
3. sélectionner les features ;
4. séparer entraînement/test ;
5. prétraiter ;
6. entraîner ;
7. mesurer ;
8. sauvegarder ;
9. servir éventuellement une prédiction.

## Structure

```text
house_project/
  data/
    houses.csv
  notebooks/
    exploration.ipynb
  src/
    train.py
    predict.py
  tests/
    test_pipeline.py
  model.joblib
  requirements.txt
  README.md
```

## Charger et inspecter

```python
import pandas as pd

data = pd.read_csv("data/houses.csv")

print(data.head())
print(data.info())
print(data.isna().sum())
print(data.describe())
```

Ne pas commencer à entraîner avant d'avoir compris les valeurs manquantes, les types et les extrêmes.

## Nettoyer

```python
data = data.drop_duplicates()

numeric_columns = ["size", "rooms", "price"]
for column in numeric_columns:
    data[column] = pd.to_numeric(
        data[column],
        errors="coerce"
    )

data = data[data["size"] > 0]
data = data[data["price"] > 0]
data = data.dropna(subset=["size", "rooms", "price"])
```

Ces règles doivent venir d'une connaissance du métier. Ici, une taille ou un prix négatif est impossible.

## Features et target

```python
X = data[["size", "rooms"]]
y = data["price"]
```

## Séparation

```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)
```

## Pipeline

```python
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("model", Ridge(alpha=1.0))
])

pipeline.fit(X_train, y_train)
predictions = pipeline.predict(X_test)
```

Toutes les transformations sont dans le pipeline.

## Mesurer

```python
from sklearn.metrics import mean_absolute_error, r2_score
import numpy as np
from sklearn.metrics import mean_squared_error

print("MAE:", mean_absolute_error(y_test, predictions))
print(
    "RMSE:",
    np.sqrt(mean_squared_error(y_test, predictions))
)
print("R2:", r2_score(y_test, predictions))
```

## Sauvegarder

```bash
python -m pip install joblib
```

```python
import joblib

joblib.dump(pipeline, "model.joblib")
```

Le fichier contient les transformations et le modèle final.

## Recharger

```python
restored_model = joblib.load("model.joblib")

new_house = pd.DataFrame({
    "size": [75],
    "rooms": [3]
})

print(restored_model.predict(new_house))
```

## Sécurité

Ne pas enregistrer :

- les données personnelles brutes ;
- les secrets ;
- les fichiers `.venv` ;
- les journaux volumineux ;
- une clé API dans le code.

## Test automatique

```python
def test_positive_values():
    sample = pd.DataFrame({
        "size": [75],
        "rooms": [3]
    })

    prediction = restored_model.predict(sample)
    assert prediction.shape == (1,)
    assert prediction[0] > 0
```

## Exercices

1. Préparer les données dans une fonction dédiée.
2. Diviser les données.
3. Construire un pipeline.
4. Mesurer au moins trois métriques.
5. Sauvegarder le pipeline.
6. Recharger le pipeline et prédire une nouvelle maison.
7. Ajouter un test positif et un test de données invalides.

**Résultat attendu :** le projet contient un pipeline relançable, aucune métrique n'est calculée sur les données d'entraînement, le fichier sauvegardé peut être rechargé, une maison valide produit une prédiction positive, et les tests échouent si une règle centrale est cassée.
