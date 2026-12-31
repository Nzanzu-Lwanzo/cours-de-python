# Pandas : catégories, séries temporelles et exports

## Séries temporelles

```python
import pandas as pd

dataframe = pd.DataFrame({
    "date": ["2026-01-01", "2026-01-02", "2026-01-03"],
    "sales": [120, 150, 130]
})

dataframe["date"] = pd.to_datetime(dataframe["date"])
dataframe = dataframe.set_index("date")
print(dataframe.resample("2D").sum())
```

## Dérouler une fenêtre

```python
dataframe["rolling_average"] = dataframe["sales"].rolling(window=2).mean()
```

Une fenêtre glissante calcule une moyenne sur les observations voisines.

## Colonnes catégorielles

```python
dataframe = pd.DataFrame({"region": ["Nord", "Sud", "Nord"]})
dataframe["region"] = dataframe["region"].astype("category")
print(dataframe["region"].cat.categories)
```

Les catégories économisent parfois de la mémoire et permettent des ordres contrôlés.

## Détection des doublons

```python
dataframe.duplicated()
dataframe.drop_duplicates()
```

## Export

```python
dataframe.to_csv("clean_sales.csv", index=False)
dataframe.to_json("clean_sales.json", orient="records")
```

## Exercices

1. Convertir une colonne date en datetime.
2. Calculer une moyenne mobile sur trois observations.
3. Transformer une colonne région en catégorie.
4. Exporter le résultat sans index.

**Résultat attendu :** la date est typée datetime, la moyenne mobile apparaît avec des valeurs initiales manquantes, les catégories sont listées, et le CSV ne contient pas la colonne d'index Pandas.
