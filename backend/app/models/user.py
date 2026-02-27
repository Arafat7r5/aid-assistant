from sqlalchemy import Column, Integer, String, Boolean
from ..database import Base


class User(Base):
    __abstract__ = True  # Base class, not a table
    id = Column(Integer, primary_key=True, index=True)
    phone = Column(String, unique=True, index=True)
    name = Column(String)
    password = Column(String)  # Hashed
    is_active = Column(Boolean, default=True)
