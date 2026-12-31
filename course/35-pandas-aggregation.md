# Pandas 4 : groupby, agrégation et tableaux croisés

## Groupby : faire des petits tas pour les comparer

**Groupby** signifie « regrouper par ». Imagine trier des crayons par couleur, puis compter ceux de chaque tas. Pandas regroupe les lignes selon une colonne, puis calcule un résumé pour chaque groupe.

## Groupby

`groupby` sépare les lignes en groupes, applique une opération puis combine les résultats.

```python
import pandas as pd

sales = pd.DataFrame({
    "region": ["Nord", "Sud", "Nord", "Est", "Sud"],
    "product": ["A", "A", "B", "B", "A"],
    "revenue": [100, 150, 200, 120, 180],
    "quantity": [2, 3, 4, 2, 5]
})

summary = sales.groupby("region", as_index=False)["revenue"].sum()
print(summary)
```

## Agrégation simple

```python
print(sales.groupby("region")["revenue"].mean())
print(sales.groupby("region")["revenue"].count())
print(sales.groupby("region")["revenue"].sum())
```

- `mean` calcule la moyenne ;
- `count` compte les valeurs non manquantes ;
- `sum` additionne.

## Plusieurs agrégations

```python
summary = sales.groupby("region").agg(
    total_revenue=("revenue", "sum"),
    average_revenue=("revenue", "mean"),
    total_quantity=("quantity", "sum"),
    row_count=("revenue", "size")
)
print(summary)
```

Cette syntaxe nommée indique clairement chaque nouvelle colonne.

## Plusieurs clés

```python
summary = sales.groupby(
    ["region", "product"],
    as_index=False
).agg(total_revenue=("revenue", "sum"))
```

Chaque combinaison région-produit devient une ligne.

## Transformer

`transform` retourne une valeur pour chaque ligne originale.

```python
sales["region_average"] = sales.groupby("region")["revenue"].transform("mean")
```

Chaque ligne reçoit la moyenne de sa région. Cette opération ne réduit pas le nombre de lignes.

## Filtrer des groupes

```python
large_regions = sales.groupby("region").filter(
    lambda group: group["revenue"].sum() >= 300
)
```

Le filtre conserve les lignes dont le groupe satisfait la condition.

## Count, nunique et size

```python
print(sales.groupby("region")["product"].nunique())
print(sales.groupby("region").size())
```

- `nunique` compte les valeurs distinctes ;
- `size` compte les lignes, même si une valeur est manquante.

## crosstab

```python
table = pd.crosstab(
    sales["region"],
    sales["product"],
    values=sales["revenue"],
    aggfunc="sum",
    dropna=False
)
print(table)
```

## pivot_table

```python
table = pd.pivot_table(
    sales,
    index="region",
    columns="product",
    values="revenue",
    aggfunc="sum",
    fill_value=0
)
```

## Tris des agrégats

```python
summary = sales.groupby("region", as_index=False)["revenue"].sum()
summary = summary.sort_values("revenue", ascending=False)
```

## Exercices

1. Calculer le chiffre d'affaires total par région.
2. Calculer moyenne, somme et nombre de lignes par produit.
3. Ajouter la moyenne de région à chaque ligne avec `transform`.
4. Conserver les régions ayant plus de 300 de revenus.
5. Construire un tableau croisé région-produit.

**Résultat attendu :** chaque région possède une valeur totale, les agrégations multiples portent des noms explicites, la moyenne locale est répétée sur chaque ligne du groupe, les groupes faibles sont exclus, et le tableau croisé contient une ligne par région.
