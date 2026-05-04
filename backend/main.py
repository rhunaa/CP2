from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pocao(BaseModel):
    nome: str
    efeito: str
    dificuldade: str
    preco_galeoes: float
    ingrediente_principal: str

pocoes = []
proximo_id = 1


@app.post("/pocoes")
def cadastrar_pocao(pocao: Pocao):
    global proximo_id

    nova_pocao = pocao.dict()
    nova_pocao["id"] = proximo_id

    pocoes.append(nova_pocao)
    proximo_id += 1

    return nova_pocao


@app.get("/pocoes")
def listar_pocoes(dificuldade: str | None = None):
    if dificuldade:
        return [
            p for p in pocoes
            if p["dificuldade"].strip().lower() == dificuldade.strip().lower()
        ]

    return pocoes


@app.get("/pocoes/{id_pocao}")
def buscar_pocao(id_pocao: int):
    for p in pocoes:
        if p["id"] == id_pocao:
            return p

    raise HTTPException(status_code=404, detail="Poção não encontrada")