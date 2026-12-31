# FastAPI avancé : Pydantic, dépendances et sécurité minimale

## Modèles imbriqués

```python
from pydantic import BaseModel, Field

class House(BaseModel):
    size: float = Field(gt=0)
    rooms: int = Field(ge=1)

class PredictionRequest(BaseModel):
    house: House
```

FastAPI gère automatiquement les erreurs de structure.

## Dépendances

Une dépendance prépare une ressource commune :

```python
from fastapi import Depends

def get_settings():
    return {"model_name": "house_price_v1"}

@app.get("/model")
def model_info(settings: dict = Depends(get_settings)):
    return settings
```

Les dépendances facilitent les tests, la base de données et l'injection de services.

## Statut HTTP

```python
from fastapi import HTTPException, status

@app.post("/predict", status_code=status.HTTP_201_CREATED)
def predict(request: PredictionRequest):
    if request.house.size > 10000:
        raise HTTPException(
            status_code=400,
            detail="Taille trop élevée"
        )
    return {"prediction": request.house.size * 2}
```

## Authentification minimale

Pour un exemple local :

```python
from fastapi import Header, HTTPException

API_TOKEN = "change-me"

@app.get("/private")
def private_data(x_api_token: str = Header(...)):
    if x_api_token != API_TOKEN:
        raise HTTPException(status_code=401, detail="Token invalide")
    return {"data": "secret"}
```

Ne pas mettre de vrai secret dans le code. Utiliser une variable d'environnement ou un gestionnaire de secrets.

## Variables d'environnement

```python
import os

model_path = os.getenv("MODEL_PATH", "model.joblib")
```

## CORS

Le CORS contrôle l'accès depuis des navigateurs externes :

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://example.com"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)
```

En développement, ne pas ouvrir toutes les origines sans raison.

## Exercices

1. Créer un modèle imbriqué contenant une maison.
2. Ajouter une dépendance retournant le nom du modèle.
3. Rejeter une taille supérieure à 10 000.
4. Protéger un endpoint avec un token d'environnement.

**Résultat attendu :** les données invalides retournent 422, une taille excessive retourne 400, une dépendance ajoute les informations du modèle, et un mauvais token retourne 401.
