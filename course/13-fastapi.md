# 14. Créer une API avec FastAPI

## Pourquoi une API

Une API permet à un autre programme d'envoyer des données et de recevoir une réponse. FastAPI utilise Python et crée aussi une documentation interactive.

## Application minimale

Créer `main.py` :

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello"}
```

Lancer :

```bash
uvicorn main:app --reload
```

Ouvrir `http://127.0.0.1:8000/docs`.

## Paramètre de chemin

```python
@app.get("/customers/{customer_id}")
def get_customer(customer_id: int):
    return {"customer_id": customer_id}
```

## Paramètre de requête

```python
@app.get("/sales")
def get_sales(limit: int = 10):
    return {"limit": limit}
```

Tester `http://127.0.0.1:8000/sales?limit=5`.

## Modèle Pydantic

Pydantic valide les données reçues :

```python
from pydantic import BaseModel, Field

class PredictionInput(BaseModel):
    size: float = Field(gt=0)
    rooms: int
```

## Endpoint de prédiction

```python
@app.post("/predict")
def predict(data: PredictionInput):
    predicted_price = data.size * 2 + data.rooms * 10
    return {"predicted_price": predicted_price}
```

Une vraie application chargerait un modèle entraîné avec scikit-learn.

## Codes HTTP

- 200 : succès ;
- 201 : ressource créée ;
- 400 : requête invalide ;
- 404 : ressource introuvable ;
- 422 : données invalides selon FastAPI/Pydantic ;
- 500 : erreur interne.

Ne jamais renvoyer les détails internes d'une erreur à des utilisateurs non autorisés.

## Exercices

1. Créer une API avec `/` et `/health`.
2. Ajouter `POST /predict` acceptant `size` et `rooms`.
3. Ajouter une validation : `size` doit être strictement positif.
4. Tester l'endpoint valide et invalide dans `/docs`.

**Résultat attendu :** `/health` renvoie un statut de santé, `/predict` renvoie une prédiction pour des données valides, et une taille négative ou zéro produit une réponse HTTP de validation.
