# backend/app/db.py
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Troque "usuario", "senha" e "nome_do_banco" pelos dados do seu MySQL
DATABASE_URL = "mysql+pymysql://root:localhost:3306/db_petshop" 

engine = create_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()
