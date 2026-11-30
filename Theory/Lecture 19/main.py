from fastapi import FastAPI, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import math
from database import engine,get_db,Base
from models import Student,Course,Enrollment
from schemas import StudentCreate,StudentUpdate,StudentResponse,StudentListResponse,CourseCreate,CourseResponse,EnrollmentCreate,EnrollmentResponse,BranchEnum
Base.metadata.create_all(bind=engine)
app=FastAPI(title="Student Management API",description="API for managing students, courses, and enrollments",version="1.0.0")
@app.get("/students",response_model=StudentListResponse)
def list_students(branch:Optional[BranchEnum]=Query(None),page:int=Query(1,ge=1),limit:int=Query(10,ge=1,le=100),db:Session=Depends(get_db)):
    q=db.query(Student)
    if branch:q=q.filter(Student.branch==branch)
    total=q.count(); return {"data":q.offset((page-1)*limit).limit(limit).all(),"total":total,"page":page,"limit":limit,"total_pages":math.ceil(total/limit)}
@app.get("/students/{student_id}",response_model=StudentResponse)
def get_student(student_id:int,db:Session=Depends(get_db)):
    s=db.query(Student).filter(Student.id==student_id).first()
    if not s: raise HTTPException(404,"Student not found")
    return s
@app.post("/students",response_model=StudentResponse,status_code=201)
def create_student(student:StudentCreate,db:Session=Depends(get_db)):
    if db.query(Student).filter(Student.email==student.email).first(): raise HTTPException(409,"Email already registered")
    s=Student(**student.model_dump()); db.add(s); db.commit(); db.refresh(s); return s
@app.put("/students/{student_id}",response_model=StudentResponse)
def update_student(student_id:int,student:StudentUpdate,db:Session=Depends(get_db)):
    s=db.query(Student).filter(Student.id==student_id).first()
    if not s: raise HTTPException(404,"Student not found")
    for k,v in student.model_dump(exclude_unset=True).items(): setattr(s,k,v)
    db.commit(); db.refresh(s); return s
@app.delete("/students/{student_id}",status_code=204)
def delete_student(student_id:int,db:Session=Depends(get_db)):
    s=db.query(Student).filter(Student.id==student_id).first()
    if not s: raise HTTPException(404,"Student not found")
    db.delete(s); db.commit(); return None
@app.get("/courses",response_model=List[CourseResponse])
def list_courses(db:Session=Depends(get_db)): return db.query(Course).all()
@app.get("/students/{student_id}/enrollments",response_model=List[EnrollmentResponse])
def list_enrollments(student_id:int,db:Session=Depends(get_db)): return db.query(Enrollment).filter(Enrollment.student_id==student_id).all()
if __name__=="__main__":
    import uvicorn; uvicorn.run("main:app",host="127.0.0.1",port=8000,reload=True)
