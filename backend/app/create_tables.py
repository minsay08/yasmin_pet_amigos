from .db import Base, engine
from .models import *

def main():
    Base.metadata.create_all(bind=engine)
    print("Tabelas criadas no MySQL com sucesso!")

if __name__ == "__main__":
    main()
