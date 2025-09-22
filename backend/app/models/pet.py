from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from ..db import Base

class Pet(Base):
    __tablename__ = "pets"
    id = Column(Integer, primary_key=True, autoincrement=True)
    anuncio_id = Column(Integer, ForeignKey("anuncios.id"), unique=True)
    especie = Column(String(100))
    raca = Column(String(100))
    idade = Column(Integer)

    anuncio = relationship("Anuncio", back_populates="pet")

