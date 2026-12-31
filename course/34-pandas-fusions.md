# Pandas 3 : fusion, concaténation et remodelage

## Merge and join : rassembler des tables correspondantes

Un **merge** ou **join** (« fusion ») rassemble des informations de deux tables grâce à une valeur commune, comme réunir deux listes grâce au numéro de client. Une **concat** (« concaténation ») empile ou colle des tables les unes aux autres.

## Fusionner sur une clé

Supposons deux tables :

```python
import pandas as pd

sales = pd.DataFrame({
    "product_id": [1, 2, 3],
    "revenue": [100, 250, 80]
})

products = pd.DataFrame({
    "product_id": [1, 2, 4],
    "name": ["A", "B", "D"]
})
```

Une fusion left garde toutes les lignes du tableau de gauche :

```python
result = sales.merge(
    products,
    on="product_id",
    how="left",
    validate="m:1"
)
```

Produit 3 ne trouve pas de nom dans `products`. Pandas conserve la ligne avec `name` égale à `NaN`.

`validate="m:1"` confirme qu'un identifiant peut apparaître plusieurs fois à gauche et une seule fois à droite.

## Inner join

```python
inner = sales.merge(products, on="product_id", how="inner")
```

Une fusion inner garde uniquement les identifiants présents dans les deux tables.

## Outer join

```python
outer = sales.merge(products, on="product_id", how="outer")
```

Une fusion outer garde les identifiants présents dans au moins une table.

## Fusionner sur des clés différentes

```python
sales = sales.rename(columns={"product_id": "id"})

result = sales.merge(
    products,
    left_on="id",
    right_on="product_id",
    how="left"
)
```

Pandas conserve les deux colonnes si elles portent des noms différents.

## Concaténation verticale

Si deux tables ont les mêmes colonnes :

```python
january = pd.DataFrame({"product": ["A"], "sales": [100]})
february = pd.DataFrame({"product": ["B"], "sales": [150]})

combined = pd.concat([january, february], ignore_index=True)
```

`ignore_index=True` crée un nouvel index propre.

## Concaténation horizontale

```python
names = pd.DataFrame({"name": ["A", "B"]})
prices = pd.DataFrame({"price": [10, 20]})

horizontal = pd.concat([names, prices], axis=1)
```

Cela place les colonnes côte à côte selon l'index.

## Pivot

`pivot` reformate une table où chaque groupe correspond à une seule ligne.

```python
sales = pd.DataFrame({
    "month": ["Jan", "Jan", "Feb", "Feb"],
    "region": ["Nord", "Sud", "Nord", "Sud"],
    "revenue": [100, 150, 120, 180]
})

print(sales.pivot(index="month", columns="region", values="revenue"))
```

Si des doublons existent pour une même paire mois-région, `pivot` échoue.

## pivot_table

`pivot_table` agrège les doublons :

```python
print(pd.pivot_table(
    sales,
    index="month",
    columns="region",
    values="revenue",
    aggfunc="sum",
    fill_value=0
))
```

## Melt

`melt` transforme des colonnes en lignes :

```python
wide = pd.DataFrame({
    "month": ["Jan", "Feb"],
    "Nord": [100, 120],
    "Sud": [150, 180]
})

long = wide.melt(
    id_vars="month",
    var_name="region",
    value_name="revenue"
)
print(long)
```

Les formats longs sont souvent plus faciles à regrouper et visualiser.

## Stack et explode

`explode` transforme une liste dans une cellule en plusieurs lignes :

```python
orders = pd.DataFrame({
    "order_id": [1, 2],
    "products": [["A", "B"], ["C"]]
})

print(orders.explode("products"))
```

## Exercices

1. Fusionner les ventes avec les informations produits.
2. Utiliser une validation `m:1`.
3. Concaténer deux DataFrames mensuels avec un index reconstruit.
4. Transformer une table large en format long.
5. Déplier une colonne contenant des listes.

**Résultat attendu :** les produits associés sont présents dans les deux tableaux, les ventes sans produit restent visibles dans un left join, les mois sont concaténés sans doublon d'index, et chaque produit listé devient une ligne après `explode`.
