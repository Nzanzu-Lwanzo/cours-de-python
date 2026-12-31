# Statistiques 2 : probabilités, distributions et tests

## Probability and hypothesis test : chance et vérification d'une idée

Une **probability** (« probabilité ») mesure une chance, comme la chance de tirer une bille rouge d'un sac. Un **hypothesis test** (« test d'hypothèse ») compare une idée à des observations pour voir si les observations la rendent peu plausible ; il ne donne pas une certitude magique.

## Probabilité

Une probabilité décrit la chance qu'un événement se produise. Elle est comprise entre 0 et 1.

```python
favorable = 2
possible = 6
probability = favorable / possible
print(probability)
```

Une probabilité de `0.3333` signifie environ 33,33 %.

## Probabilité conditionnelle

La probabilité de A sachant B est notée P(A|B).

Exemple :

```python
spam_with_link = 40
spam_total = 100
probability = spam_with_link / spam_total
print(probability)
```

Cela est différent de la probabilité qu'un e-mail avec lien soit du spam si l'on ne connaît pas la proportion globale.

## Loi normale

Une distribution normale est symétrique autour de sa moyenne.

```python
import numpy as np

rng = np.random.default_rng(42)
measurements = rng.normal(loc=170, scale=10, size=1000)

print(measurements.mean())
print(measurements.std())
```

`loc` est la moyenne. `scale` est l'écart-type.

## Loi uniforme

Toutes les valeurs entre deux bornes ont une densité égale.

```python
uniform_values = rng.uniform(low=0, high=1, size=1000)
```

## Loi binomiale

Une loi binomiale compte le nombre de succès sur un nombre fixe d'essais indépendants.

```python
binomial_values = rng.binomial(n=10, p=0.5, size=1000)
```

Ici, chaque essai peut être 0 ou 1. Avec `n=10` et `p=0.5`, une moyenne approchée vaut `5`.

## Intervalle de confiance

Un intervalle de confiance décrit une plage d'estimation autour d'une statistique.

Pour une moyenne, avec la taille `n`, la moyenne `mean` et l'écart-type `std` :

```python
from scipy import stats

data = np.array([12, 15, 14, 18, 20])
n = len(data)
mean = data.mean()
standard_error = data.std(ddof=1) / np.sqrt(n)

interval = stats.t.interval(
    confidence=0.95,
    df=n - 1,
    loc=mean,
    scale=standard_error
)
print(interval)
```

L'intervalle dépend du niveau choisi, de la taille de l'échantillon et de la distribution.

## Hypothèse nulle

Un test statistique commence souvent par une hypothèse nulle :

- H0 : les moyennes sont égales ;
- H1 : les moyennes sont différentes.

## Test t

```python
group_a = np.array([12, 14, 15, 13, 16])
group_b = np.array([18, 19, 17, 20, 21])

result = stats.ttest_ind(group_a, group_b)
print(result.statistic)
print(result.pvalue)
```

Une valeur p faible suggère que les données observées sont peu compatibles avec H0. Elle ne donne pas seule la probabilité que H0 soit vraie.

Une p-value dépend de l'échantillon, de sa taille et des hypothèses du test.

## Test de corrélation

```python
size = np.array([50, 60, 70, 80])
price = np.array([100, 120, 145, 170])

result = stats.pearsonr(size, price)
print(result.statistic)
print(result.pvalue)
```

Le test de Pearson vérifie une corrélation linéaire sous certaines hypothèses.

## Normalité

```python
result = stats.shapiro(measurements[:100])
print(result.statistic)
print(result.pvalue)
```

Ce test ne dit pas que les données sont « normales » avec certitude. Il fournit un indice statistique.

## Attention à la causalité

Si les ventes et les dépenses publicitaires augmentent ensemble, plusieurs explications restent possibles :

- publicité augmente les ventes ;
- ventes fortes permettent davantage de publicité ;
- saison ou marché influence les deux ;
- échantillonnage produit une coïncidence.

Une expérience contrôlée est nécessaire pour tester plus directement une causalité.

## Exercices

1. Générer 10 000 valeurs normales et mesurer moyenne et écart-type.
2. Construire un échantillon binomial.
3. Calculer un intervalle de confiance.
4. Exécuter un test t entre deux groupes.
5. Exécuter un test de corrélation.

**Résultat attendu :** les statistiques simulées se rapprochent des paramètres demandés, l'intervalle contient une borne basse et haute, le test t fournit statistique et p-value, et le test de corrélation fournit un coefficient avec sa p-value.
