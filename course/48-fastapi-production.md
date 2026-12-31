# FastAPI 4 : authentification, tests, déploiement et prédiction

## Authentication and deployment : vérifier et mettre à disposition

L'**authentication** (« authentification ») vérifie qui demande l'accès, comme montrer un badge à l'entrée. Le **deployment** (« déploiement ») consiste à installer l'application sur un ordinateur accessible afin que d'autres personnes ou programmes puissent l'utiliser.

## Token d'environnement

```python
import os
from fastapi import Header, HTTPException

def verify_token(x_api_token: str = Header(...)):
    expected = os.getenv("API_TOKEN")
    if expected is None or x_api_token != expected:
        raise HTTPException(
            status_code=401,
            detail="Token invalide"
        )
```

Définir le token avant de lancer :

```bash
export API_TOKEN="valeur-locale-secrete"
uvicorn main:app --reload
```

Sur Windows, la variable est définie autrement.

## OAuth2PasswordBearer

```python
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="token"
)

@app.get("/protected")
def protected(token: str = Depends(oauth2_scheme)):
    return {"token_received": bool(token)}
```

Ce schéma décrit le transport du token. Il ne remplace pas la vérification du jeton.

Pour une authentification sérieuse, utiliser OAuth2, OpenID Connect ou un fournisseur approuvé avec vérification des signatures.

## Charger un modèle

```python
import joblib

model = joblib.load("model.joblib")

class House(BaseModel):
    size: float = Field(gt=0)
    rooms: int = Field(ge=1)

@app.post("/predict")
def predict(house: House):
    prediction = model.predict([[
        house.size,
        house.rooms
    ]])[0]
    return {"predicted_price": float(prediction)}
```

La forme doit être identique aux features vues pendant l'entraînement.

Si le modèle attend un DataFrame nommé, utiliser un DataFrame lors de la prédiction :

```python
import pandas as pd

frame = pd.DataFrame([{
    "size": house.size,
    "rooms": house.rooms
}])
```

## Tester avec TestClient

```python
from fastapi.testclient import TestClient

client = TestClient(app)

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["message"] == "Hello"
```

Pour le modèle :

```python
def test_predict_invalid_size():
    response = client.post(
        "/predict",
        json={"size": 0, "rooms": 3}
    )
    assert response.status_code == 422
```

## BackgroundTasks

Une tâche légère peut être exécutée après l'envoi de la réponse.

```python
from fastapi import BackgroundTasks

@app.post("/report")
def create_report(
    background_tasks: BackgroundTasks
):
    background_tasks.add_task(
        generate_report,
        "report.csv"
    )
    return {"status": "scheduled"}
```

Pour une longue tâche, utiliser une file de messages ou un worker séparé.

## Gestion des erreurs

```python
@app.exception_handler(ValueError)
async def value_error_handler(request, exception):
    return JSONResponse(
        status_code=400,
        content={"detail": str(exception)}
    )
```

Ne pas inclure de secrets ou de traces internes dans une réponse publique.

## Logging

```python
import logging

logger = logging.getLogger("house-api")

@app.post("/predict")
def predict(house: House):
    logger.info("Prediction requested")
    return {"status": "ok"}
```

Ne pas journaliser les données personnelles, mots de passe ou jetons.

## Déploiement

Développement :

```bash
uvicorn main:app --reload
```

Production :

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

Pour plusieurs processus, utiliser un serveur de production adapté et un proxy inverse.

## Requirements

```text
fastapi
uvicorn[standard]
joblib
numpy
pandas
scikit-learn
pytest
httpx
```

Installer :

```bash
python -m pip install -r requirements.txt
```

## Docker conceptuel

Un conteneur contient l'application, ses dépendances et sa configuration.

Un Dockerfile ressemble conceptuellement à :

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Projet API complet

L'API finale peut contenir :

- `GET /health` ;
- `POST /predict` ;
- validation Pydantic ;
- chargement du pipeline ;
- authentification ;
- tests ;
- logging ;
- CORS limité ;
- fichier de dépendances ;
- README d'installation.

## Exercices

1. Charger un pipeline depuis `model.joblib`.
2. Ajouter `/health`.
3. Valider les données de prédiction.
4. Ajouter un authentification par token.
5. Tester une prédiction valide et invalide.
6. Ajouter un journal sans secret.

**Résultat attendu :** `/health` retourne 200, une prédiction valide retourne un nombre float, une taille invalide retourne 422, un mauvais token retourne 401, les tests FastAPI passent, et aucun secret n'est visible dans le code ou les journaux.
