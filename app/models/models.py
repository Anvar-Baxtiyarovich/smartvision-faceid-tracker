from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.db.base import Base
from pgvector.sqlalchemy import Vector

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="user")
    created_at = Column(DateTime, default=datetime.utcnow)

class Employee(Base):
    __tablename__ = "employees"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    position = Column(String)
    department = Column(String)
    avatar_url = Column(String)
    face_vector = Column(Vector(512))
    outfit_vector = Column(Vector(432))
    
    activity_logs = relationship("ActivityLog", back_populates="employee")

class Camera(Base):
    __tablename__ = "cameras"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    rtsp_url = Column(String, nullable=False)
    location = Column(String)
    zone_type = Column(String)
    status = Column(String, default="active")

class ActivityLog(Base):
    __tablename__ = "activity_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"))
    event_type = Column(String, nullable=False)
    camera_name = Column(String)
    confidence = Column(Float)
    details = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    employee = relationship("Employee", back_populates="activity_logs")
