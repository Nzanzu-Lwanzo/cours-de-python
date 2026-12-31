# Machine Learning 3 : régression, classification et métriques

## Regression and classification : choisir quel genre de réponse chercher

Une **regression** (« régression ») prédit un nombre, comme un prix. Une **classification** (« classification ») choisit une étiquette, comme « spam » ou « pas spam ». Une **metric** (« mesure de performance ») est une note qui aide à savoir si les réponses du modèle sont souvent correctes.

## Régression

La régression produit une valeur continue.

Modèles courants :

- régression linéaire ;
- Ridge/Lasso ;
- arbres de décision ;
- forêts aléatoires ;
- gradient boosting.

Pour commencer :

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
```

## Classification

La classification assigne une classe.

Exemple :

```python
from sklearn.linear_model import LogisticRegression

classifier = LogisticRegression(max_iter=1000)
classifier.fit(X_train, y_train)
predicted_classes = classifier.predict(X_test)
```

Malgré son nom, `LogisticRegression` est un modèle de classification.

## Probabilités

```python
probabilities = classifier.predict_proba(X_test)
print(probabilities)
```

Chaque ligne représente la probabilité des classes. Elles peuvent être arrondies pour l'affichage.

## Accuracy

```python
from sklearn.metrics import accuracy_score

accuracy = accuracy_score(y_test, predicted_classes)
print(accuracy)
```

L'accuracy est la proportion de prédictions exactes.

Elle devient trompeuse sur une classe rare. Si 99 % des transactions sont normales, prédire toujours « normale » donne 99 % d'accuracy mais ne détecte aucune fraude.

## Matrice de confusion

```python
from sklearn.metrics import confusion_matrix

matrix = confusion_matrix(y_test, predicted_classes)
print(matrix)
```

Pour une classification avec classes négative et positive :

```text
[[vrai négatif, faux positif],
 [faux négatif, vrai positif]]
```

Interprétation :

- vrai positif : anomalie détectée correctement ;
- faux positif : alarme alors que tout était normal ;
- vrai négatif : normalité détectée correctement ;
- faux négatif : anomalie non détectée.

## Precision

```python
from sklearn.metrics import precision_score

precision = precision_score(y_test, predicted_classes)
```

La précision répond : parmi les prédictions positives, combien sont réellement positives ?

## Recall

```python
from sklearn.metrics import recall_score

recall = recall_score(y_test, predicted_classes)
```

Le rappel répond : parmi les vraies positives, combien ont été détectées ?

## F1

```python
from sklearn.metrics import f1_score

f1 = f1_score(y_test, predicted_classes)
```

F1 combine précision et rappel. Il est utile pour une classe positive rare.

## Classification report

```python
from sklearn.metrics import classification_report

print(classification_report(y_test, predicted_classes))
```

Le rapport affiche précision, recall et F1 par classe.

## ROC-AUC

ROC-AUC mesure la qualité du classement des probabilités.

```python
from sklearn.metrics import roc_auc_score

score = roc_auc_score(
    y_test,
    classifier.predict_proba(X_test)[:, 1]
)
print(score)
```

Un score de 0.5 est proche d'un classement aléatoire. Un score proche de 1 est meilleur.

AUC ne remplace pas le choix d'un seuil de décision.

## Seuil de décision

Par défaut, un modèle peut utiliser 0.5 comme seuil.

```python
probabilities_positive = classifier.predict_proba(X_test)[:, 1]
predictions_custom = (probabilities_positive >= 0.7).astype(int)
```

Un seuil plus élevé réduit les faux positifs souvent, mais peut augmenter les faux négatifs.

## MAE, RMSE et R2

```python
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)
import numpy as np

mae = mean_absolute_error(y_test, predictions)
rmse = np.sqrt(mean_squared_error(y_test, predictions))
r2 = r2_score(y_test, predictions)
```

Utiliser plusieurs métriques permet de voir à la fois la taille moyenne des erreurs, la sensibilité aux grandes erreurs et la proportion expliquée.

## Exercices

1. Entraîner un modèle de régression.
2. Calculer MAE, RMSE et R2.
3. Entraîner un LogisticRegression.
4. Produire une matrice de confusion.
5. Calculer précision, rappel, F1 et ROC-AUC.
6. Tester un seuil différent de 0.5.

**Résultat attendu :** les métriques de régression sont cohérentes, la matrice contient quatre groupes pour une classification binaire, les scores sont calculés sur le test, et un seuil modifié produit explicitement un nouveau tableau de prédictions.
