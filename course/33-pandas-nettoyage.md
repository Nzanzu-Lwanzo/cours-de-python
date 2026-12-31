# Pandas 2 : sélection, nettoyage et types

## Cleaning data : ranger et réparer avant l'analyse

**Cleaning data** (« nettoyage des données ») signifie vérifier et corriger une table avant de calculer. Comme ranger une boîte de Lego avant de construire, on repère les pièces absentes, les doublons et celles qui ne sont pas du bon type.

## Obtenir une liste de colonnes

```python
import pandas as pd

dataframe = pd.DataFrame({
    "customer_id": ["C1", "C2", "C3"],
    "age": ["34", "unknown", "45"],
    "city": [" Dakar ", "Dakar", "Thiès "],
    "sales": [100.0, None, 200.0]
})
```

Affichez toujours les données réelles avant de nettoyer :

```python
print(dataframe)
print(dataframe.dtypes)
```

## Conversion numérique

```python
dataframe["age"] = pd.to_numeric(
    dataframe["age"],
    errors="coerce"
)
```

`errors="coerce"` transforme les valeurs invalides en `NaN`. Cela masque une donnée incorrecte : il faut aussi compter ces conversions.

```python
print(dataframe["age"].isna().sum())
```

## Nettoyer une chaîne

```python
dataframe["city"] = dataframe["city"].str.strip()
dataframe["city"] = dataframe["city"].str.lower()
```

- `str.strip()` retire les espaces aux extrémités ;
- `str.lower()` transforme en minuscules.

Après nettoyage :

```text
dakar
thiès
```

## Remplacer des valeurs

```python
dataframe["city"] = dataframe["city"].replace("", "inconnu")
```

Remplacer plusieurs valeurs :

```python
dataframe["city"] = dataframe["city"].replace({
    "dakar": "Dakar",
    "thiès": "Thiès"
})
```

## Valeurs manquantes

Compter :

```python
print(dataframe.isna().sum())
```

Calculer la proportion :

```python
print(dataframe.isna().mean())
```

Supprimer une ligne contenant une valeur manquante :

```python
cleaned = dataframe.dropna()
```

Supprimer seulement les lignes ayant une colonne manquante :

```python
cleaned = dataframe.dropna(subset=["age"])
```

Remplacer une valeur manquante :

```python
dataframe["sales"] = dataframe["sales"].fillna(0)
dataframe["age"] = dataframe["age"].fillna(dataframe["age"].median())
```

Utiliser `0` peut être faux pour une variable inconnue. Pour des prix ou des âges, la médiane ou une catégorie « inconnu » peut être plus correcte selon le métier.

## Interpolation

Pour des séries régulières, une valeur manquante peut être estimée par ses voisins :

```python
dataframe["sales"] = dataframe["sales"].interpolate()
```

L'interpolation ne convient pas à tous les phénomènes. Elle peut introduire une estimation artificielle.

## Types

```python
print(dataframe.dtypes)
```

Types courants :

- `int64` ;
- `float64` ;
- `object` pour des chaînes ou données mixtes ;
- `bool` ;
- `datetime64` ;
- `category`.

Créer une catégorie :

```python
dataframe["city"] = dataframe["city"].astype("category")
```

Convertir une date :

```python
dataframe["date"] = pd.to_datetime(
    dataframe["date"],
    errors="coerce"
)
```

## Détecter les doublons

```python
print(dataframe.duplicated())
print(dataframe.duplicated().sum())
```

Toujours préciser les clés métier :

```python
deduplicated = dataframe.drop_duplicates(
    subset=["customer_id"],
    keep="first"
)
```

## Filtrer avec plusieurs conditions

```python
filtered = dataframe[
    (dataframe["age"] >= 18)
    & (dataframe["sales"] >= 100)
]
```

Pour « ou » :

```python
filtered = dataframe[
    (dataframe["city"] == "Dakar")
    | (dataframe["city"] == "Thiès")
]
```

## Copier ou modifier

Certaines opérations peuvent produire une vue ou une copie. Pour éviter les avertissements Pandas :

```python
subset = dataframe[dataframe["age"] >= 18].copy()
subset["age"] = subset["age"].astype(int)
```

## Exercices

1. Créer une table contenant une colonne âge texte, une ville avec espaces et une colonne numérique avec valeur manquante.
2. Convertir l'âge en numérique avec `coerce`.
3. Nettoyer les espaces et normaliser les villes.
4. Remplacer les valeurs manquantes selon une règle explicite.
5. Supprimer les doublons selon `customer_id`.

**Résultat attendu :** toutes les colonnes ont un type cohérent, aucune chaîne invalide ne reste dans l'âge, les espaces sont supprimés, les doublons clés sont supprimés, et le nombre de valeurs manquantes est explicitement connu.
