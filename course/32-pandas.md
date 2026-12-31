# Pandas 1 : comprendre les Series et DataFrames

## DataFrame : une feuille de calcul avec des noms

Un **DataFrame** Pandas ressemble à une feuille de calcul : les informations sont rangées en lignes et en colonnes, avec un nom au-dessus de chaque colonne. Une **Series** est une seule colonne. On peut ainsi demander « montre les prix » ou « garde seulement les lignes de Dakar ».

Pandas utilise des tableaux NumPy pour effectuer certains calculs ; les tableaux NumPy sont expliqués à partir du [chapitre 27](27-numpy.md).

## Pourquoi Pandas

Pandas représente des données tabulaires : lignes, colonnes, noms de colonnes et types. Il construit les opérations courantes de nettoyage et d'analyse autour d'un tableau nommé `DataFrame`.

Pandas repose largement sur NumPy. Chaque colonne possède souvent un tableau NumPy sous-jacent, mais Pandas ajoute les noms de colonnes, les index, les valeurs manquantes et les opérations par étiquette.

## Installer et importer

```bash
python -m pip install pandas
```

```python
import pandas as pd
```

`pd` est l'alias conventionnel.

## Une Series

Une `Series` est une colonne indexée.

```python
sales = pd.Series([120, 95, 140])

print(sales)
print(type(sales))
```

Elle affiche les valeurs et un index :

```text
0    120
1     95
2    140
dtype: int64
```

L'index peut être personnalisé :

```python
sales = pd.Series(
    [120, 95, 140],
    index=["Jan", "Feb", "Mar"]
)

print(sales["Feb"])
```

Une Series peut donc être accédée par position ou par étiquette.

## Un DataFrame

Un `DataFrame` est une table de plusieurs Series partageant le même index.

```python
data = {
    "product": ["A", "B", "A", "C"],
    "sales": [120, 80, 150, 200],
    "region": ["Nord", "Sud", "Nord", "Est"]
}

dataframe = pd.DataFrame(data)
print(dataframe)
```

Chaque clé devient une colonne. Chaque liste devient une colonne de données.

## Index

Un **index** est une étiquette de ligne. Comme les numéros sur les pages d'un cahier, il aide à retrouver ou à aligner une ligne ; ce n'est pas nécessairement une colonne qui décrit la donnée.

Par défaut, un DataFrame possède un index entier commençant à 0.

```python
print(dataframe.index)
```

L'index n'est pas nécessairement la colonne utilisée comme identifiant. Une colonne peut être différente de l'index :

```python
dataframe = dataframe.set_index("product")
print(dataframe)
```

Pour revenir à l'index normal :

```python
dataframe = dataframe.reset_index()
```

## Inspection générale

```python
print(dataframe.head())
print(dataframe.tail())
print(dataframe.shape)
print(dataframe.columns)
print(dataframe.dtypes)
print(dataframe.index)
```

- `head()` affiche les premières lignes ;
- `tail()` affiche les dernières ;
- `shape` donne `(lignes, colonnes)` ;
- `columns` liste les noms ;
- `dtypes` donne le type de chaque colonne.

## Résumé statistique

```python
print(dataframe.describe())
```

`describe()` résume les colonnes numériques. Il indique généralement le nombre, la moyenne, l'écart-type, les quartiles et les valeurs extrêmes.

Pour toute la table :

```python
print(dataframe.info())
```

`info()` indique les colonnes, les types, l'utilisation mémoire et les valeurs non nulles.

## Sélectionner une colonne

```python
sales = dataframe["sales"]
print(type(sales))
```

Sélectionner plusieurs colonnes :

```python
subset = dataframe[["product", "sales"]]
print(subset)
```

Les doubles crochets indiquent une liste de colonnes. Les simples crochets indiquent une colonne seule.

## Sélection par étiquette avec loc

```python
print(dataframe.loc[0])
```

`loc` utilise les étiquettes de l'index.

```python
print(dataframe.loc[0:2, ["product", "sales"]])
```

Avec `loc`, la borne finale est incluse.

## Sélection par position avec iloc

```python
print(dataframe.iloc[0])
print(dataframe.iloc[0:3, [0, 1]])
```

`iloc` utilise des positions entières comme NumPy. Avec les slices, la borne finale reste exclue.

## Filtrer des lignes

```python
large_sales = dataframe[dataframe["sales"] >= 100]
print(large_sales)
```

Python construit d'abord un masque booléen :

```python
mask = dataframe["sales"] >= 100
print(mask)
```

Pandas garde les lignes pour lesquelles le masque vaut `True`.

## Valeurs manquantes

Pandas représente une valeur manquante courante par `NaN` ou `NA`.

```python
print(dataframe.isna())
print(dataframe.isna().sum())
```

Ne pas utiliser `dataframe == None` pour tester les valeurs manquantes.

## Modifier une table

Créer une nouvelle colonne :

```python
dataframe["taxed_sales"] = dataframe["sales"] * 1.18
```

La même opération s'applique à toutes les lignes.

Renommer :

```python
dataframe = dataframe.rename(columns={"sales": "revenue"})
```

Supprimer :

```python
dataframe = dataframe.drop(columns=["taxed_sales"])
```

## Lire un CSV

```python
dataframe = pd.read_csv("sales.csv")
```

Les paramètres courants :

```python
pd.read_csv("sales.csv", sep=",", encoding="utf-8")
```

## Exporter

```python
dataframe.to_csv("sales_clean.csv", index=False)
```

`index=False` évite d'ajouter la colonne d'index Pandas dans le fichier CSV.

## Exercices

1. Construire un DataFrame avec `product`, `quantity`, `price`, `region`.
2. Afficher les cinq premières lignes.
3. Afficher les formes, colonnes et types.
4. Sélectionner les colonnes `product` et `price`.
5. Filtrer les produits dont le prix dépasse 100.
6. Créer une colonne `revenue`.
7. Exporter le résultat en CSV.

**Résultat attendu :** une table propre possède une colonne de chiffre d'affaires calculée ligne par ligne, un filtre ne conserve que les prix demandés, et le fichier CSV ne contient pas d'index artificiel.
