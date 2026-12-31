# FastAPI 1 : comprendre une API HTTP

## API et HTTP

Une API permet à deux programmes de communiquer. HTTP est un protocole de requêtes et réponses.

Une requête contient généralement :

- une méthode : GET, POST, PUT, DELETE ;
- une URL ;
- des paramètres ;
- parfois un corps JSON ;
- parfois des en-têtes.

Une réponse contient :

- un code HTTP ;
- des en-têtes ;
- éventuellement un corps JSON.

Exemple :

```text
GET /customers/123

HTTP 200
{"customer_id": 123, "name": "Awa"}
```

## FastAPI

FastAPI construit une API Python avec :

- validation automatique ;
- documentation interactive ;
- annotations de types ;
- support asynchrone ;
- production via ASGI.

## Installer

```bash
python -m pip install fastapi "uvicorn[standard]"
```

## Première application

Créer `main.py` :

```python
from fastapi import FastAPI

app = FastAPI(
    title="Course API",
    description="API d'exemple pour apprendre FastAPI",
    version="1.0.0"
)

@app.get("/")
def read_root():
    return {"message": "Hello"}
```

- `FastAPI()` crée l'application ;
- `@app.get("/")` associe une route au verbe GET ;
- `read_root()` calcule la réponse ;
- le dictionnaire devient une réponse JSON.

## Lancer le serveur

```bash
uvicorn main:app --reload
```

Les informations :

- `main` : module `main.py` ;
- `app` : variable FastAPI ;
- `--reload` : redémarre après une modification.

Ouvrir :

```text
http://127.0.0.1:8000
http://127.0.0.1:8000/docs
http://127.0.0.1:8000/redoc
```

## Paramètre de chemin

```python
@app.get("/customers/{customer_id}")
def get_customer(customer_id: int):
    return {"customer_id": customer_id}
```

`customer_id: int` indique que l'identifiant doit être un entier.

Avec `/customers/123`, la valeur devient `123`.

Avec `/customers/abc`, FastAPI retourne une erreur de validation 422.

## Paramètre de requête

```python
@app.get("/sales")
def get_sales(limit: int = 10):
    return {"limit": limit}
```

L'URL :

```text
/sales?limit=5
```

produit `limit = 5`.

Sans paramètre :

```text
/sales
```

produit `limit = 10`.

## Paramètre obligatoire

```python
@app.get("/search")
def search(query: str):
    return {"query": query}
```

Sans `query`, FastAPI demande le paramètre et retourne 422.

## Query avec validation

```python
from typing import Annotated
from fastapi import Query

@app.get("/rankings")
def rankings(
    limit: Annotated[int, Query(ge=1, le=100)] = 10
):
    return {"limit": limit}
```

`ge=1` exige une valeur supérieure ou égale à 1. `le=100` exige une valeur inférieure ou égale à 100.

## Endpoint POST

```python
from pydantic import BaseModel

class House(BaseModel):
    size: float
    rooms: int

@app.post("/predict")
def predict(house: House):
    prediction = house.size * 2 + house.rooms * 10
    return {"predicted_price": prediction}
```

FastAPI lit automatiquement le corps JSON :

```json
{
  "size": 75,
  "rooms": 3
}
```

## Pydantic

Pydantic transforme et vérifie les données reçues. `House` décrit le contrat d'entrée.

## Codes HTTP

- `200` : succès ;
- `201` : création réussie ;
- `204` : succès sans corps ;
- `400` : requête invalide ;
- `401` : authentification absente ou invalide ;
- `403` : accès interdit ;
- `404` : ressource absente ;
- `422` : données structurées invalides ;
- `500` : erreur interne.

## Erreur personnalisée

```python
from fastapi import HTTPException

@app.get("/customers/{customer_id}")
def get_customer(customer_id: int):
    if customer_id < 1:
        raise HTTPException(
            status_code=404,
            detail="Client introuvable"
        )
    return {"customer_id": customer_id}
```

Ne pas exposer le chemin complet d'un fichier, une clé API ou une pile d'erreur interne.

## Documentation interactive

Dans `/docs`, Swagger UI permet :

- de lire les routes ;
- de lire les schémas ;
- d'envoyer une requête ;
- de voir le code HTTP ;
- de voir le JSON de réponse.

## Exercices

1. Créer une application avec `/` et `/health`.
2. Ajouter une route `/customers/{customer_id}`.
3. Ajouter une route `/sales?limit=...`.
4. Créer une classe Pydantic `House`.
5. Ajouter `POST /predict`.
6. Tester avec `/docs`.

**Résultat attendu :** `/` répond sans authentification, `/health` indique un statut, les paramètres numériques sont validés, une taille correcte produit une prédiction, une saisie incorrecte retourne une erreur de validation visible.
