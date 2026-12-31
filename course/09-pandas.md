# 10. Pandas : données tabulaires

## Series et DataFrame

Une `Series` contient une colonne. Un `DataFrame` représente une table :

```python
import pandas as pd

data = {
    "product": ["A", "B", "A", "C"],
    "sales": [120, 80, 150, 200],
    "region": ["Nord", "Sud", "Nord", "Est"]
}

dataframe = pd.DataFrame(data)
print(dataframe)
```

## Inspecter

```python
dataframe.head()
dataframe.shape
dataframe.dtypes
dataframe.describe()
dataframe.isna().sum()
```

## Sélectionner

```python
dataframe["sales"]
dataframe[["product", "sales"]]
dataframe.loc[0]
dataframe[dataframe["sales"] >= 100]
```

## Nettoyer

```python
dataframe["sales"] = dataframe["sales"].fillna(0)
dataframe = dataframe.drop_duplicates()
dataframe = dataframe.rename(columns={"sales": "revenue"})
```

## Regrouper

```python
summary = dataframe.groupby("product", as_index=False)["revenue"].sum()
print(summary)
```

`groupby` agrège des lignes selon une catégorie.

## Trier

```python
summary.sort_values("revenue", ascending=False)
```

## Lire et écrire

```python
sales = pd.read_csv("sales.csv")
sales.to_csv("sales_clean.csv", index=False)
```

## Exercices

1. Charger un CSV contenant `date`, `product`, `quantity`, `price`.
2. Créer une colonne `revenue` égale à `quantity * price`.
3. Supprimer les doublons.
4. Calculer le chiffre d'affaires par produit.

**Résultat attendu :** la table contient une nouvelle colonne `revenue`; les doublons ont disparu; le résultat agrégé possède une ligne par produit et une valeur totale.
