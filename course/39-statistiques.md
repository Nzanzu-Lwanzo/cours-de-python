# Statistiques 1 : tendances, dispersion et relation

## Statistics : décrire un groupe avec quelques nombres

**Statistics** (« statistiques ») est une façon de résumer beaucoup d'observations. Par exemple, au lieu de lire toutes les notes d'une classe, on peut regarder leur moyenne, leur valeur centrale et l'écart entre elles.

Les statistiques décrivent les données que l'on a ; elles ne disent pas toujours pourquoi ces données sont apparues.

## Population et échantillon

Une population contient toutes les observations qui nous intéressent. Un échantillon contient une partie observée.

Exemple :

- population : tous les clients d'une entreprise ;
- échantillon : 500 clients mesurés ;
- observation : une ligne représentant un client.

Une statistique calculée sur un échantillon estime parfois une statistique de la population.

## Moyenne

La moyenne est la somme des valeurs divisée par le nombre de valeurs.

```python
import numpy as np

values = np.array([10, 12, 12, 20, 100])
mean = values.mean()
print(mean)
```

Pour `[10, 12, 12, 20, 100]`, la moyenne vaut `30.8`.

Elle est sensible aux valeurs extrêmes : remplacer `100` par `1000` augmenterait beaucoup la moyenne.

## Médiane

La médiane est la valeur centrale après tri.

```python
print(np.median(values))
```

Ici, `np.median` vaut `12.0`.

Avec un nombre pair de valeurs, la médiane est la moyenne des deux valeurs centrales.

Elle est plus robuste qu'une moyenne face aux valeurs extrêmes.

## Mode

Le mode est la valeur la plus fréquente.

Avec Pandas :

```python
import pandas as pd

dataframe = pd.DataFrame({"score": [12, 15, 12, 18, 20, 12]})
print(dataframe["score"].mode())
```

Une variable peut avoir plusieurs modes.

## Écart interquartile

Les quartiles divisent les valeurs triées :

- Q1 : premier quartile ;
- Q2 : médiane ;
- Q3 : troisième quartile.

```python
q1 = np.percentile(values, 25)
q3 = np.percentile(values, 75)
iqr = q3 - q1

print(q1, q3, iqr)
```

L'IQR mesure la dispersion centrale, entre 25 % et 75 % des observations.

## Variance

La variance moyenne les écarts au carré avec la moyenne :

```python
print(values.var())
```

Elle utilise des unités carrées. Par exemple, une variance de prix est exprimée en euros carrés.

La variance d'échantillon peut utiliser `ddof=1` :

```python
print(values.var(ddof=1))
```

NumPy calcule la variance de population par défaut. Pandas utilise souvent `ddof=1` pour une colonne.

## Écart-type

L'écart-type est la racine carrée de la variance :

```python
print(values.std())
```

Il retrouve approximativement l'unité originale. Dans les distributions normales, environ 68 % des observations sont souvent à moins d'un écart-type de la moyenne.

## Intervalle

```python
range_value = values.max() - values.min()
print(range_value)
```

L'intervalle dépend entièrement des deux valeurs extrêmes.

## Quantiles

```python
print(np.quantile(values, [0.25, 0.5, 0.75]))
```

Un quantile indique une valeur sous laquelle se trouve une proportion donnée.

## Corrélation

La corrélation mesure une relation linéaire.

```python
size = np.array([50, 60, 70, 80])
price = np.array([100, 120, 145, 170])

correlation = np.corrcoef(size, price)[0, 1]
print(correlation)
```

Valeurs courantes :

- `1` : relation linéaire positive forte ;
- `-1` : relation linéaire négative forte ;
- `0` : pas de relation linéaire détectée.

Une corrélation ne prouve pas qu'une variable en cause une autre.

## Covariance

La covariance mesure comment deux variables varient ensemble :

```python
print(np.cov(size, price)[0, 1])
```

Sa grandeur dépend des unités. La corrélation standardise cette mesure.

## Valeurs aberrantes

Une valeur aberrante peut être :

- une erreur de saisie ;
- une donnée réelle rare ;
- une unité différente ;
- une observation qui mérite une investigation.

Une règle simple avec l'IQR peut suggérer une anomalie :

```python
lower_bound = q1 - 1.5 * iqr
upper_bound = q3 + 1.5 * iqr

print(lower_bound, upper_bound)
print(values[(values < lower_bound) | (values > upper_bound)])
```

Cette règle est un indicateur, pas une preuve automatique que la valeur doit être supprimée.

## Statistiques avec Pandas

```python
dataframe = pd.DataFrame({
    "age": [20, 25, 30, 40, 100],
    "sales": [50, 80, 70, 90, 120]
})

print(dataframe.describe())
print(dataframe.corr(numeric_only=True))
```

## Exercices

1. Calculer moyenne, médiane, mode, variance et écart-type.
2. Calculer l'IQR.
3. Déterminer les valeurs suggérées comme aberrantes par IQR.
4. Calculer la corrélation entre taille et prix.
5. Comparer une moyenne très sensible à une médiane robuste.

**Résultat attendu :** avec `[10, 12, 12, 20, 100]`, la moyenne vaut `30.8`, la médiane `12.0`, le mode `12`, et une différence importante entre moyenne et médiane doit être expliquée par la valeur extrême.
