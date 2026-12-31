# Visualisation 1 : choisir et construire un graphique

## Data visualization : transformer une table en image

**Data visualization** (« visualisation des données ») transforme des nombres en dessins lisibles. Un graphique est comme un dessin qui aide les yeux à repérer une hausse, une baisse ou une différence plus vite qu'une longue liste.

On choisit le type de graphique selon la question : une courbe pour suivre le temps, des barres pour comparer des catégories, un nuage de points pour regarder deux nombres ensemble.

## Pourquoi visualiser

Une table permet une analyse précise, mais un graphique permet de voir rapidement une tendance, une anomalie ou une comparaison.

Une visualisation doit répondre à une question :

- les ventes augmentent-elles ?
- quelles catégories sont les plus importantes ?
- deux variables évoluent-elles ensemble ?
- quelle valeur semble atypique ?

## Installer Matplotlib

```bash
python -m pip install matplotlib
```

```python
import matplotlib.pyplot as plt
```

Le module `pyplot` conserve une interface proche des exemples courts.

## Courbe

Une courbe convient à une mesure évoluant dans le temps.

```python
months = ["Jan", "Feb", "Mar", "Apr"]
sales = [120, 150, 130, 190]

plt.plot(months, sales, marker="o")
plt.xlabel("Mois")
plt.ylabel("Ventes")
plt.title("Évolution mensuelle des ventes")
plt.grid(axis="y", alpha=0.3)
plt.tight_layout()
plt.show()
```

Chaque élément est expliqué :

- `plt.plot` trace les points reliés ;
- `marker="o"` affiche les observations ;
- `xlabel` nomme l'axe horizontal ;
- `ylabel` nomme l'axe vertical ;
- `title` donne le sujet ;
- `tight_layout` évite les chevauchements ;
- `show` ouvre ou rend la figure.

## Diagramme en barres

Un diagramme en barres compare des catégories.

```python
regions = ["Nord", "Sud", "Est"]
revenues = [400, 250, 320]

plt.bar(regions, revenues)
plt.xlabel("Région")
plt.ylabel("Chiffre d'affaires")
plt.title("Ventes par région")
plt.show()
```

Pour des catégories longues ou nombreuses, utiliser des barres horizontales :

```python
plt.barh(regions, revenues)
plt.show()
```

Les barres de quantités doivent généralement commencer à zéro. Une autre origine peut exagérer les différences.

## Histogramme

Un histogramme représente la distribution d'une variable numérique.

```python
ages = [18, 20, 22, 25, 25, 27, 30, 31, 45, 48, 55]

plt.hist(ages, bins=5, edgecolor="black")
plt.xlabel("Âge")
plt.ylabel("Nombre d'observations")
plt.title("Distribution des âges")
plt.show()
```

Chaque barre compte combien de valeurs tombent dans une plage. Modifier `bins` peut changer la perception de la distribution.

## Nuage de points

Un scatter plot compare deux variables numériques.

```python
size = [50, 60, 70, 80, 90]
price = [100, 120, 145, 170, 210]

plt.scatter(size, price)
plt.xlabel("Surface")
plt.ylabel("Prix")
plt.title("Prix selon la surface")
plt.show()
```

Un nuage ne prouve pas qu'une relation est causale.

## Diagramme circulaire

Un diagramme circulaire représente une proportion d'un total, mais il devient difficile à lire avec beaucoup de catégories.

```python
values = [40, 25, 35]
labels = ["Nord", "Sud", "Est"]

plt.pie(values, labels=labels, autopct="%1.1f%%")
plt.title("Répartition des ventes")
plt.show()
```

## Boîte à moustaches

Une boîte à moustaches résume une distribution et met les valeurs extrêmes en évidence.

```python
plt.boxplot([ages])
plt.ylabel("Âge")
plt.title("Répartition des âges")
plt.show()
```

## Figure et axes

L'interface orientée objet offre davantage de contrôle :

```python
figure, axis = plt.subplots()
axis.plot(months, sales)
axis.set_xlabel("Mois")
axis.set_ylabel("Ventes")
axis.set_title("Ventes mensuelles")
plt.show()
```

`figure` représente la fenêtre complète. `axis` représente un graphique particulier.

## Sauvegarder

```python
plt.savefig("sales.png", dpi=150, bbox_inches="tight")
```

PNG convient aux documents. `dpi=150` augmente la résolution.

Pour vectoriel :

```python
plt.savefig("sales.svg")
```

## Matplotlib avec Pandas

```python
import pandas as pd

dataframe = pd.DataFrame({
    "region": ["Nord", "Sud", "Est"],
    "sales": [400, 250, 320]
})

dataframe.plot(
    kind="bar",
    x="region",
    y="sales",
    legend=False
)
plt.ylabel("Ventes")
plt.tight_layout()
plt.show()
```

Pandas appelle Matplotlib, mais il reste utile de maîtriser les fonctions Matplotlib pour personnaliser les détails.

## Exercices

1. Tracer une courbe des températures sur une semaine.
2. Construire un diagramme en barres des ventes par région.
3. Construire un histogramme des âges.
4. Construire un nuage de points taille-prix.
5. Ajouter titres, unités et grilles utiles.
6. Sauvegarder au moins une image.

**Résultat attendu :** chaque graphique porte une question claire, les axes sont nommés avec les unités disponibles, une courbe montre l'évolution, un histogramme compte des plages, un scatter associe deux colonnes, et la figure est enregistrée sans chevauchement.
