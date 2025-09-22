from sqlalchemy import Column, Integer, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from datetime import datetime
from ..db import Base

class Curtida(Base):
    __tablename__ = "curtidas"
    id = Column(Integer, primary_key=True, autoincrement=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"))
    anuncio_id = Column(Integer, ForeignKey("anuncios.id"))
    criado_em = Column(DateTime, default=datetime.utcnow)

    usuario = relationship("Usuario", back_populates="curtidas")
    anuncio = relationship("Anuncio", back_populates="curtidas")

    __table_args__ = (UniqueConstraint("usuario_id", "anuncio_id", name="uix_usuario_anuncio"),)
