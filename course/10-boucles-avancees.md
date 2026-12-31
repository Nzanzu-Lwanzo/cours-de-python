# Boucles avancées : break, continue, pass et else

## Contrôler une répétition

Dans une **loop** (« boucle »), `break` ressemble à « arrête la liste, j'ai trouvé », alors que `continue` signifie « ignore cet élément et regarde le suivant ». Les deux changent ce qui se passe pendant la répétition.

## Loop control statements

**Loop control statements** signifie « instructions de contrôle de boucle ». Elles modifient le comportement normal d'une boucle.

Une boucle normale suit cette structure : choisir un élément, exécuter le corps, revenir au début. `break` rompt immédiatement cette répétition. `continue` termine seulement le tour courant. `pass` ne fait rien. `else` peut exécuter une logique lorsque aucune rupture `break` n'a arrêté la boucle.

## break

`break` arrête immédiatement la boucle.

```python
for attempt in range(1, 6):
    print("Tentative", attempt)
    if attempt == 3:
        break
```

Ce mécanisme convient à une recherche : dès que l'élément est trouvé, il est inutile de continuer.

```python
temperatures = [18, 21, 39, 22]

for temperature in temperatures:
    if temperature >= 35:
        print("Alerte :", temperature)
        break
```

## continue

`continue` ignore le reste du tour courant et passe directement au suivant.

```python
scores = [12, -1, 15, 18]

for score in scores:
    if score < 0:
        continue
    print("Score valide :", score)
```

## pass

`pass` ne fait rien. Il sert temporairement à compléter une structure.

```python
for number in range(5):
    pass
```

Dans du code final, `pass` est souvent un signe qu'une partie reste à implémenter.

## else avec une boucle

Le bloc `else` d'une boucle s'exécute si aucun `break` n'a arrêté la boucle.

```python
target = 30
temperatures = [18, 21, 22]

for temperature in temperatures:
    if temperature == target:
        print("Température trouvée")
        break
else:
    print("Température non trouvée")
```

La condition du `else` porte sur la boucle, pas sur sa dernière itération.

## while avec compteur

Une boucle `while` doit avoir une règle de sortie.

```python
attempt = 0

while attempt < 3:
    attempt += 1
    print("Tentative", attempt)
```

Pour arrêter manuellement un programme bloqué dans une boucle infinie, utiliser Ctrl+C dans le terminal.

## Exercices

1. Parcourir des scores et ignorer les valeurs négatives avec `continue`.
2. Arrêter la boucle avec `break` dès que un score dépasse 19.
3. Chercher un identifiant avec `for/else`.

**Résultat attendu :** les scores négatifs ne sont pas affichés, la boucle s'arrête au premier score supérieur à 19, et un identifiant absent affiche `non trouvé`.
