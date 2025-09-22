from sqlalchemy import Column, Integer, Float, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from ..db import Base

class Produto(Base):
    __tablename__ = "produtos"
    id = Column(Integer, primary_key=True, autoincrement=True)
    anuncio_id = Column(Integer, ForeignKey("anuncios.id"), unique=True)
    preco = Column(Float, nullable=False, default=0.0)
    em_promocao = Column(Boolean, default=False)

    anuncio = relationship("Anuncio", back_populates="produto")
