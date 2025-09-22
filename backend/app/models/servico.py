from sqlalchemy import Column, Integer, Float, ForeignKey
from sqlalchemy.orm import relationship
from ..db import Base

class Servico(Base):
    __tablename__ = "servicos"
    id = Column(Integer, primary_key=True, autoincrement=True)
    anuncio_id = Column(Integer, ForeignKey("anuncios.id"), unique=True)
    duracao_min = Column(Integer)
    preco = Column(Float, default=0.0)

    anuncio = relationship("Anuncio", back_populates="servico")
