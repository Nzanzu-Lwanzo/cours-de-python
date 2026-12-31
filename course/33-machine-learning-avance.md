# Machine Learning avancé : prétraitement, pipelines et métriques

## Transformer les données

Les modèles numériques nécessitent des types cohérents.

```python
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
```

## Pipeline complet

```python
numeric_features = ["size", "rooms"]

numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

preprocessor = ColumnTransformer([
    ("numeric", numeric_pipeline, numeric_features)
])
```

Le pipeline applique les transformations correctement aux données d'entraînement.

## Validation croisée

La validation croisée utilise plusieurs découpages :

```python
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LinearRegression

scores = cross_val_score(
    LinearRegression(),
    X,
    y,
    cv=5,
    scoring="neg_mean_absolute_error"
)
```

Convertir les scores négatifs en MAE positive :

```python
mae_scores = -scores
print(mae_scores.mean())
```

## Classification

Pour une classification binaire :

```python
from sklearn.metrics import accuracy_score, precision_score, recall_score
```

- Accuracy : proportion totale correcte ;
- Precision : proportion des prédictions positives réellement positives ;
- Recall : proportion des cas positifs détectés.

Dans une détection médicale ou frauduleuse, ces mesures peuvent avoir des priorités différentes.

## Matrice de confusion

```python
from sklearn.metrics import confusion_matrix

matrix = confusion_matrix(y_test, predictions)
print(matrix)
```

Elle distingue vrais positifs, vrais négatifs, faux positifs et faux négatifs.

## Surapprentissage

Un modèle surapprend lorsque ses performances sur l'entraînement sont très bonnes mais ses performances sur le test sont faibles.

Solutions courantes :

- plus de données ;
- données représentatives ;
- moins de complexité ;
- régularisation ;
- validation croisée ;
- arrêt précoce.

## Exercices

1. Construire un pipeline avec imputation puis normalisation.
2. Utiliser une validation croisée à cinq partitions.
3. Calculer une matrice de confusion sur une classification.

**Résultat attendu :** le pipeline possède les deux étapes demandées, cinq scores sont produits, puis la matrice contient quatre groupes de prédictions pour une classification binaire.
