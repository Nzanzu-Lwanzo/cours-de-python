# 11. Visualiser des données

## Choisir un graphique

- courbe : évolution dans le temps ;
- histogramme : distribution d'une variable ;
- nuage de points : relation entre deux variables ;
- diagramme en barres : comparaison de catégories ;
- boîte à moustaches : dispersion et valeurs extrêmes.

## Matplotlib

```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [120, 150, 130, 190]

plt.plot(months, sales, marker="o")
plt.xlabel("Month")
plt.ylabel("Sales")
plt.title("Monthly sales")
plt.tight_layout()
plt.show()
```

## Barres et histogramme

```python
plt.bar(["A", "B", "C"], [40, 25, 55])
plt.show()

plt.hist(sales, bins=5)
plt.show()
```

## Avec Pandas

```python
import pandas as pd

dataframe = pd.DataFrame({"product": ["A", "B", "C"], "sales": [40, 25, 55]})
dataframe.plot(kind="bar", x="product", y="sales")
```

## Bonnes pratiques

- donner un titre et des unités aux axes ;
- commencer les barres à zéro ;
- ne pas utiliser trop de couleurs ;
- préciser si les données sont en euros, pourcentage ou unités ;
- sauvegarder une figure reproductible :

```python
plt.savefig("sales.png", dpi=150)
```

## Exercices

1. Tracer l'évolution mensuelle de la température.
2. Construire un diagramme en barres du nombre de ventes par région.
3. Ajouter titre, noms des axes et sauvegarder l'image.

**Résultat attendu :** deux fichiers ou affichages distincts, avec des axes lisibles, des étiquettes exactes et aucun titre générique comme `Plot`.
