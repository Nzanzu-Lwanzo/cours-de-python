# Pandas 5 : séries temporelles, catégories et export

## Time series : ranger les observations dans le temps

Une **time series** (« série temporelle ») est une suite d'observations datées, comme la température mesurée chaque jour. Pandas peut les trier, les regrouper par semaine et calculer une moyenne sur les jours voisins.

## Convertir une date

Une chaîne ne permet pas les opérations temporelles comme l'ajout d'un mois ou le regroupement par semaine.

```python
import pandas as pd

dataframe = pd.DataFrame({
    "date": ["2026-01-01", "2026-01-03", "2026-01-31"],
    "sales": [100, 150, 200]
})

dataframe["date"] = pd.to_datetime(
    dataframe["date"],
    format="%Y-%m-%d",
    errors="coerce"
)

print(dataframe.dtypes)
```

`errors="coerce"` transforme les dates invalides en `NaT`, l'équivalent temporel de `NaN`.

## Index temporel

```python
dataframe = dataframe.set_index("date").sort_index()
print(dataframe)
```

Un index datetime permet le resampling et les fenêtres temporelles.

## resample

```python
print(dataframe.resample("7D").sum())
```

`7D` signifie sept jours. Chaque période reçoit les observations incluses dans ses bornes.

Fréquences courantes :

- `D` : jour ;
- `W` : semaine ;
- `M` : fin de mois ;
- `MS` : début de mois ;
- `Q` : trimestre ;
- `h` : heure.

## Moyenne mobile

```python
dataframe["rolling_average"] = dataframe["sales"].rolling(
    window=2,
    min_periods=1
).mean()
```

Une fenêtre de 2 utilise au début une seule observation, puis les deux dernières observations.

## Décalage temporel

```python
dataframe["previous_sales"] = dataframe["sales"].shift(1)
dataframe["difference"] = (
    dataframe["sales"] - dataframe["previous_sales"]
)
```

`shift(1)` décale les valeurs d'une ligne vers le bas.

## Fuseaux horaires

```python
dates = pd.to_datetime(
    ["2026-01-01 08:00:00"],
    utc=True
)
print(dates)
```

Le fuseau UTC représente une heure universelle. Pour convertir en heure locale :

```python
dakar_dates = pd.DatetimeIndex(dates).tz_convert("Africa/Dakar")
print(dakar_dates)
```

## Catégories

```python
dataframe = pd.DataFrame({
    "region": ["Nord", "Sud", "Nord", "Est"]
})

dataframe["region"] = dataframe["region"].astype("category")
print(dataframe["region"].cat.categories)
```

Les catégories ont un ensemble fini de valeurs.

Ajouter un ordre :

```python
dataframe["region"] = pd.Categorical(
    dataframe["region"],
    categories=["Nord", "Sud", "Est"],
    ordered=True
)
```

## Export CSV

```python
dataframe.to_csv(
    "clean_sales.csv",
    index=False,
    encoding="utf-8"
)
```

`index=False` évite d'écrire l'index Pandas comme une colonne inutile.

## Export JSON

```python
dataframe.to_json(
    "clean_sales.json",
    orient="records",
    force_ascii=False
)
```

`orient="records"` produit une liste d'objets JSON. `force_ascii=False` conserve les caractères accentués.

## Export Excel

```bash
python -m pip install openpyxl
```

```python
dataframe.to_excel("clean_sales.xlsx", index=False)
```

## Exercices

1. Convertir une colonne date en datetime.
2. Trier la table chronologiquement.
3. Calculer une moyenne mobile de trois observations.
4. Ajouter les ventes de la période précédente.
5. Transformer une région en catégorie ordonnée.
6. Exporter le résultat en CSV et JSON.

**Résultat attendu :** les dates sont interprétées comme datetime, les périodes précédentes sont accessibles sans mélange d'ordre, la moyenne mobile existe sur chaque fenêtre disponible, les régions ont un ordre connu, et les exports peuvent être relus par Pandas.
