# FastAPI 4 : authentification, tests, déploiement et prédiction

Cette page rassemble des exemples avancés. Elle suppose que tu connais déjà
les routes, les modèles de données et les dépendances présentés dans les
[chapitres FastAPI précédents](45-fastapi.md). Les extraits indiquent les
imports nécessaires lorsqu'ils sont autonomes ; ceux qui réutilisent `app`,
`House` ou `model` s'ajoutent au projet construit dans ces chapitres.

## Objectifs

Tu vas apprendre à protéger une route avec un secret de développement, à
comprendre ce que vérifie un jeton, à tester une API, puis à distinguer un
lancement local d'un déploiement. Un exemple de prédiction n'est utilisable
que si le fichier de modèle a été produit par le projet d'entraînement et
si ses dépendances sont compatibles.

## Authentification et déploiement

L'**authentication** (« authentification ») vérifie qui demande l'accès, comme montrer un badge à l'entrée. Le **deployment** (« déploiement ») consiste à installer l'application sur un ordinateur accessible afin que d'autres personnes ou programmes puissent l'utiliser.

## Protéger une route avec un secret local

```python
import os
from fastapi import Depends, Header, HTTPException

def verify_token(x_api_token: str = Header(...)):
    expected = os.getenv("API_TOKEN")
    if expected is None or x_api_token != expected:
        raise HTTPException(
            status_code=401,
            detail="Token invalide"
        )

@app.get("/private")
def read_private_data(token: str = Depends(verify_token)):
    return {"access": "autorisé"}
```

La fonction compare l'en-tête reçu avec le secret conservé dans une variable
d'environnement. Une variable d'environnement est une valeur fournie au
programme par le système au démarrage. Elle évite d'écrire le secret dans le
fichier source. Cette comparaison simple sert à illustrer le mécanisme ; elle
ne remplace pas un système d'identité adapté à une vraie application.

Dans PowerShell, définir le secret pour la session courante puis lancer
l'application :

```powershell
$env:API_TOKEN = "secret-local-pour-cet-exercice"
py -m uvicorn main:app --reload
```

Dans un terminal macOS ou Linux, la forme est différente :

```bash
export API_TOKEN="valeur-locale-secrete"
python -m uvicorn main:app --reload
```

Ne partage pas cette valeur et ne la committe pas dans Git. `--reload` est
utile pendant le développement local ; il ne convient pas au lancement de
production.

## Ce que fait OAuth2PasswordBearer

```python
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="token"
)

@app.get("/protected")
def protected(token: str = Depends(oauth2_scheme)):
    return {"token_received": bool(token)}
```

`OAuth2PasswordBearer` décrit comment récupérer un jeton Bearer dans la
requête. Dans cet exemple, `bool(token)` vérifie seulement qu'une chaîne a
été reçue : ce n'est pas une validation de son identité, de sa signature ou
de son expiration. Il faut une vérification adaptée avant d'autoriser une
action protégée.

Pour une authentification sérieuse, utiliser OAuth2, OpenID Connect ou un fournisseur approuvé avec vérification des signatures.

## Charger un modèle entraîné

```python
import joblib
from pydantic import BaseModel, Field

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

`model.joblib` doit déjà exister et provenir d'un entraînement contrôlé.
Charger un fichier sérialisé provenant d'une source inconnue peut exécuter
du code ; ne charge donc que des fichiers de confiance. La forme et l'ordre
des entrées doivent correspondre aux caractéristiques utilisées pendant
l'entraînement.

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

Ces tests supposent que la route `/` renvoie bien `{"message": "Hello"}`
et que le modèle Pydantic `House` refuse une taille égale à zéro. `pytest`
et `httpx` doivent être installés dans l'environnement du projet pour
exécuter les tests.

## Tâche légère en arrière-plan

Une tâche légère peut être exécutée après l'envoi de la réponse.

```python
from fastapi import BackgroundTasks

def generate_report(filename: str) -> None:
    # Exemple de travail court ; le vrai traitement dépend du projet.
    with open(filename, "w", encoding="utf-8") as report_file:
        report_file.write("Rapport créé\n")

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

Pour une tâche longue, utiliser une file de messages ou un processus de
travail séparé. `BackgroundTasks` ne remplace pas un système conçu pour
reprendre les tâches après l'arrêt du serveur.

## Gestion des erreurs

```python
from fastapi import Request
from fastapi.responses import JSONResponse

@app.exception_handler(ValueError)
async def value_error_handler(request: Request, exception: ValueError):
    return JSONResponse(
        status_code=400,
        content={"detail": str(exception)}
    )
```

Ne pas inclure de secrets ou de traces internes dans une réponse publique.

## Journaliser sans révéler de données

```python
import logging

logger = logging.getLogger("house-api")

@app.get("/health")
def health_check():
    logger.info("Health check requested")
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

## Dépendances de l'application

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

Place ces noms dans un fichier `requirements.txt` à la racine du projet,
puis installe-les dans l'environnement Python du projet :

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
4. Ajouter une authentification par jeton.
5. Tester une prédiction valide et invalide.
6. Ajouter un journal sans secret.

**Résultat attendu :** `/health` retourne le code HTTP 200, une prédiction
valide renvoie un nombre, une taille invalide retourne le code 422, un
secret incorrect retourne le code 401, les tests passent, et aucun secret
n'est visible dans le code ou les journaux.
