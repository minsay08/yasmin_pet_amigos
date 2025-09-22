import csv
from .db import SessionLocal, engine, Base
from .models import Usuario

def importar_usuarios(caminho="usuarios.csv"):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    with open(caminho, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            usuario = Usuario(
                nome=row.get("nome"),
                email=row.get("email"),
                senha=row.get("senha")
            )
            db.add(usuario)

    db.commit()
    db.close()
    print("✅ Usuários importados do CSV.")

if __name__ == "__main__":
    importar_usuarios()
