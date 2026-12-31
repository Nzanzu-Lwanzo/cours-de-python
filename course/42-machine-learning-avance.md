# Machine Learning 2 : prétraitement, pipelines et validation croisée

## Preprocessing and pipeline : préparer les ingrédients dans le bon ordre

Le **preprocessing** (« prétraitement ») prépare les données avant de les donner au modèle, comme laver et couper les ingrédients avant de cuisiner. Un **pipeline** (« chaîne de traitement ») relie ces étapes dans le bon ordre pour refaire la même préparation à chaque fois.

## Transformer sans fuite

Un modèle ne peut pas apprendre directement toutes les données brutes :

- une chaîne doit être encodée ;
- une valeur manquante doit être traitée ;
- des unités différentes peuvent être normalisées ;
- des catégories doivent devenir des nombres.

Ces transformations doivent être ajustées uniquement sur les données d'entraînement.

## Imputation

```python
from sklearn.impute import SimpleImputer

imputer = SimpleImputer(strategy="median")
X_imputed = imputer.fit_transform(X_train)
```

`fit_transform` calcule la médiane sur `X_train`, puis remplace les NaN. Pour `X_test`, utiliser seulement `transform`.

```python
X_test_imputed = imputer.transform(X_test)
```

## Normalisation

StandardScaler transforme une colonne pour avoir une moyenne proche de 0 et un écart-type proche de 1.

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)
```

Ne pas faire `fit_transform(X_test)`, car le test ne doit pas ajuster les paramètres.

## Encodage catégoriel

```python
from sklearn.preprocessing import OneHotEncoder

encoder = OneHotEncoder(handle_unknown="ignore")
regions = [["Nord"], ["Sud"], ["Est"]]

encoded = encoder.fit_transform(regions)
print(encoded.toarray())
print(encoder.categories_)
```

One-hot crée une colonne indicatrice par catégorie. `handle_unknown="ignore"` évite une erreur si une nouvelle catégorie apparaît.

## Pipeline

Un pipeline compose les étapes dans leur ordre réel :

```python
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression

pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("model", LinearRegression())
])

pipeline.fit(X_train, y_train)
predictions = pipeline.predict(X_test)
```

Chaque étape doit produire la sortie attendue par la suivante :

1. imputation ;
2. normalisation ;
3. modèle.

## ColumnTransformer

Un jeu de données peut mélanger numérique et catégorie :

```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder

numeric_features = ["size", "rooms"]
categorical_features = ["region"]

preprocessor = ColumnTransformer([
    ("numeric", Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ]), numeric_features),
    ("categorical", Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore"))
    ]), categorical_features)
])

complete_pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", LinearRegression())
])
```

`ColumnTransformer` applique les transformations uniquement aux colonnes nommées.

## Validation croisée

La validation croisée divise les données d'entraînement en plusieurs partitions.

```python
from sklearn.model_selection import cross_val_score

scores = cross_val_score(
    pipeline,
    X,
    y,
    cv=5,
    scoring="neg_mean_absolute_error"
)

mae_scores = -scores
print(mae_scores)
print(mae_scores.mean())
print(mae_scores.std())
```

Avec `cv=5` :

- chaque partition sert une fois de validation ;
- les quatre autres servent d'entraînement ;
- chaque observation reçoit une prédiction hors entraînement.

L'absence de fuite exige que toutes les transformations soient dans le pipeline.

## GridSearch

GridSearch essaie plusieurs combinaisons d'hyperparamètres.

```python
from sklearn.linear_model import Ridge

ridge_pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("model", Ridge())
])

parameters = {
    "model__alpha": [0.1, 1.0, 10.0]
}
```

Le préfixe `model__alpha` désigne le paramètre `alpha` de l'étape nommée `model`.

```python
from sklearn.model_selection import GridSearchCV

search = GridSearchCV(
    ridge_pipeline,
    parameters,
    cv=5,
    scoring="neg_mean_absolute_error"
)

search.fit(X_train, y_train)
print(search.best_params_)
print(search.best_score_)
print(search.best_estimator_)
```

## Surapprentissage

Un modèle surapprend si :

- erreur d'entraînement très faible ;
- erreur de test nettement plus élevée ;
- modèle très sensible aux petites variations.

Solutions possibles :

- davantage de données ;
- données plus représentatives ;
- régularisation ;
- modèle moins complexe ;
- validation croisée ;
- moins de features inutiles.

## Sous-apprentissage

Un modèle sous-apprend si l'erreur d'entraînement reste élevée. Cela peut venir :

- d'une relation trop complexe pour un modèle linéaire ;
- de features insuffisantes ;
- de données mal préparées ;
- d'un modèle mal paramétré.

## Exercices

1. Construire un pipeline avec imputation et normalisation.
2. Tester plusieurs valeurs `alpha` avec GridSearch.
3. Exécuter une validation croisée à cinq partitions.
4. Vérifier que aucune transformation n'utilise directement les données de test.

**Résultat attendu :** chaque partition produit un score, le pipeline garde imputation, normalisation et modèle ensemble, GridSearch retourne une meilleure combinaison de paramètres, et les résultats sont exprimés sous forme de MAE positive.
