# Pandas avancé : nettoyage, fusion et agrégation

## Fusionner

```python
import pandas as pd

sales = pd.DataFrame({"product_id": [1, 2], "revenue": [100, 250]})
products = pd.DataFrame({"product_id": [1, 2], "name": ["A", "B"]})

result = sales.merge(products, on="product_id", how="left")
```

`left` conserve toutes les lignes du tableau de gauche.

## Valeurs manquantes

```python
dataframe = pd.DataFrame({"price": [10, None, 30], "city": ["A", None, "C"]})
print(dataframe.isna().sum())
print(dataframe.dropna())
print(dataframe.fillna({"price": 0, "city": "Inconnu"}))
```

Ne remplacez pas chaque valeur manquante automatiquement : le remplacement dépend du sens métier.

## Transformer

```python
dataframe["price"] = pd.to_numeric(dataframe["price"], errors="coerce")
dataframe["city"] = dataframe["city"].str.strip().str.lower()
```

## Agrégation multiple

```python
summary = dataframe.groupby("city").agg(
    average_price=("price", "mean"),
    row_count=("price", "size")
)
```

## Tableau croisé

```python
sales_by_region = pd.pivot_table(
    dataframe,
    values="price",
    index="city",
    aggfunc="sum",
    fill_value=0
)
```

## Exercices

1. Fusionner ventes et produits par identifiant.
2. Compter les valeurs manquantes.
3. Nettoyer une colonne texte.
4. Calculer moyenne et nombre de lignes par région.

**Résultat attendu :** une table fusionnée contient les noms produits, les valeurs manquantes sont comptées, les espaces sont supprimés, et chaque région possède moyenne et effectif.
