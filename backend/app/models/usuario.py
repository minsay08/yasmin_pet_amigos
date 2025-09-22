from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from ..db import Base

class Usuario(Base):
    __tablename__ = "usuarios"
    id = Column(Integer, primary_key=True, autoincrement=True)
    nome = Column(String(120), nullable=False)
    email = Column(String(200), unique=True, nullable=False)
    senha = Column(String(200), nullable=False)
    criado_em = Column(DateTime, default=datetime.utcnow)

    anuncios = relationship("Anuncio", back_populates="usuario")
    curtidas = relationship("Curtida", back_populates="usuario")
    comentarios = relationship("Comentario", back_populates="usuario")

    
