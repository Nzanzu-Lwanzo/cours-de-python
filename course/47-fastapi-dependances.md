# FastAPI 3 : dépendances, bases de données et services

## Dependency and database : emprunter un outil et ranger durablement

Une **dependency** (« dépendance ») est un outil ou un renseignement qu'une route reçoit pour faire son travail, comme un modèle prêt à utiliser. Une **database** (« base de données ») est un rangement organisé où les informations peuvent rester même après la fermeture du programme.

## Pourquoi les dépendances

Une dépendance fournit une valeur à plusieurs endpoints :

- configuration ;
- session utilisateur ;
- connexion base de données ;
- modèle chargé ;
- journalisation.

Elle évite la duplication.

## Dépendance simple

```python
from fastapi import Depends, FastAPI

app = FastAPI()

def get_settings():
    return {
        "model_name": "house_price_v1",
        "environment": "development"
    }

@app.get("/settings")
def read_settings(settings: dict = Depends(get_settings)):
    return settings
```

FastAPI appelle `get_settings()`, puis injecte sa valeur dans `settings`.

## Dépendance avec cache

Les dépendances sont mises en cache pour une même requête :

```python
def get_database():
    return {"connected": True}

@app.get("/summary")
def summary(database: dict = Depends(get_database)):
    return database
```

Si plusieurs paramètres utilisent la même dépendance, FastAPI l'appelle une seule fois selon le contexte de requête.

## Modèle global

```python
import joblib

model = joblib.load("model.joblib")

def get_model():
    return model

@app.post("/predict")
def predict(
    house: PredictionInput,
    loaded_model=Depends(get_model)
):
    return {"prediction": loaded_model.predict([
        [house.size, house.rooms]
    ])[0]}
```

Cette route dépend d'un modèle chargé une seule fois au démarrage.

## Base SQLite simple

```python
import sqlite3
from contextlib import contextmanager

@contextmanager
def database_connection():
    connection = sqlite3.connect("app.db")
    try:
        yield connection
    finally:
        connection.close()
```

Créer une dépendance :

```python
def get_database():
    with database_connection() as connection:
        yield connection
```

Le code avant `yield` s'exécute avant l'endpoint. Le code après `yield` s'exécute après.

## CRUD

CRUD signifie :

- Create : créer ;
- Read : lire ;
- Update : modifier ;
- Delete : supprimer.

Exemple GET :

```python
@app.get("/customers/{customer_id}")
def read_customer(
    customer_id: int,
    database=Depends(get_database)
):
    row = database.execute(
        "SELECT id, name FROM customers WHERE id = ?",
        (customer_id,)
    ).fetchone()

    if row is None:
        raise HTTPException(status_code=404)
    return {"id": row[0], "name": row[1]}
```

Le point d'interrogation est un paramètre SQL. Il évite les injections SQL basiques.

Ne jamais construire une requête avec une concaténation de l'entrée utilisateur.

## SQLAlchemy

SQLAlchemy est une bibliothèque ORM et SQL courante. Une application FastAPI peut l'utiliser avec une session dépendante.

Structure générale :

```python
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

Chaque endpoint reçoit la session et la session est fermée après la requête.

## Middleware

Un middleware traite toutes les requêtes ou réponses.

```python
import time

@app.middleware("http")
async def add_duration_header(request, call_next):
    started = time.perf_counter()
    response = await call_next(request)
    elapsed = time.perf_counter() - started
    response.headers["X-Process-Time"] = str(elapsed)
    return response
```

## CORS

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://example.com"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)
```

Ne pas utiliser `allow_origins=["*"]` avec des informations sensibles sans une analyse de sécurité.

## Sécurité minimale

Extraire un token depuis un en-tête :

```python
from fastapi import Header, HTTPException

def verify_token(x_api_token: str = Header(...)):
    if x_api_token != "temporary-test-token":
        raise HTTPException(status_code=401)
    return x_api_token
```

Ne jamais conserver un vrai secret dans le fichier source. Utiliser une variable d'environnement ou un secret manager.

## Exercices

1. Créer une dépendance pour les paramètres du modèle.
2. Charger un modèle une seule fois.
3. Créer une connexion SQLite dépendante.
4. Ajouter une route de lecture sécurisée.
5. Ajouter un middleware mesurant le temps.

**Résultat attendu :** chaque endpoint utilise la dépendance appropriée, le modèle est chargé une fois, la connexion est fermée après chaque requête, un identifiant absent retourne 404, et chaque réponse contient un temps de traitement si le middleware est installé.
