# Visualisation 2 : sous-graphiques, styles et graphiques statistiques

## Subplots and statistical plots : plusieurs fenêtres pour regarder les données

Un **subplot** (« sous-graphique ») est un petit graphique placé à côté d'un autre dans la même figure, comme plusieurs dessins sur une même page. Un graphique statistique résume la forme d'un groupe de nombres pour que l'on voie sa répartition.

## Plusieurs graphiques

```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [120, 150, 130, 190]
returns = [5, 8, 7, 10]

figure, axes = plt.subplots(1, 2, figsize=(10, 4))

axes[0].plot(months, sales)
axes[0].set_title("Ventes")

axes[1].plot(months, returns)
axes[1].set_title("Retours")

figure.suptitle("Tableau de bord")
figure.tight_layout()
plt.show()
```

`(1, 2)` signifie une ligne et deux colonnes. `axes` est une liste NumPy des graphiques.

## Deux graphiques empilés

```python
figure, axes = plt.subplots(2, 1, sharex=True)
axes[0].plot(months, sales)
axes[1].plot(months, returns)
plt.tight_layout()
plt.show()
```

`sharex=True` utilise le même axe horizontal.

## Couleurs et styles

```python
plt.plot(months, sales, color="#0072B2", linestyle="--", linewidth=2)
```

- `color` fixe la couleur ;
- `linestyle` fixe le type de ligne ;
- `linewidth` fixe l'épaisseur.

## Légende

```python
plt.plot(months, sales, label="Ventes")
plt.plot(months, returns, label="Retours")
plt.legend()
plt.show()
```

La légende explique les séries. Les étiquettes doivent être lisibles.

## Axe secondaire

Si les échelles sont différentes :

```python
figure, axis1 = plt.subplots()
axis2 = axis1.twinx()

axis1.plot(months, sales, color="blue")
axis2.plot(months, returns, color="orange")

axis1.set_ylabel("Ventes")
axis2.set_ylabel("Retours")
plt.show()
```

Un second axe peut rendre une comparaison trompeuse. Il faut l'utiliser avec prudence.

## Rotation des étiquettes

```python
categories = ["Janvier", "Février", "Mars", "Avril"]

plt.bar(categories, sales)
plt.xticks(rotation=45, ha="right")
plt.tight_layout()
plt.show()
```

## Annotations

```python
plt.plot(months, sales)
plt.annotate(
    "Pic",
    xy=("Apr", 190),
    xytext=("Mar", 210),
    arrowprops={"arrowstyle": "->"}
)
plt.show()
```

## Seaborn

Seaborn simplifie les graphiques statistiques :

```bash
python -m pip install seaborn
```

```python
import seaborn as sns
import pandas as pd

dataframe = pd.DataFrame({
    "size": [50, 60, 70, 80, 90],
    "price": [100, 120, 145, 170, 210]
})

sns.scatterplot(data=dataframe, x="size", y="price")
plt.show()
```

Seaborn utilise souvent des DataFrames.

## Ligne de régression

```python
sns.regplot(
    data=dataframe,
    x="size",
    y="price",
    ci=95
)
plt.show()
```

`ci=95` affiche un intervalle de confiance approximatif autour de la courbe.

## Catégories

```python
categories = pd.DataFrame({
    "region": ["Nord", "Sud", "Nord", "Est", "Sud"],
    "sales": [100, 90, 130, 150, 120]
})

sns.boxplot(data=categories, x="region", y="sales")
plt.show()
```

## Éviter les graphiques trompeurs

- ne pas tronquer arbitrairement une barre ;
- ne pas mélanger unités ou échelles ;
- écrire clairement les valeurs manquantes ;
- ne pas surcharger ;
- ne pas utiliser une couleur seule pour un contraste essentiel ;
- distinguer corrélation et causalité.

## Exercices

1. Construire une figure avec deux sous-graphiques.
2. Superposer ventes et retours avec une légende.
3. Ajouter une annotation sur le maximum.
4. Construire un scatter Seaborn avec une droite de régression.
5. Construire une boîte à moustaches par région.

**Résultat attendu :** la figure possède une disposition lisible, des axes distinctement nommés, une annotation exacte sur une valeur remarquable, une régression visible et aucune légende ambiguë.
