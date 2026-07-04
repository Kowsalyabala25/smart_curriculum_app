package com.example.smartapp.service;

import com.example.smartapp.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {

    private final List<Student> students = new ArrayList<>();

    public Student addStudent(Student student) {

        students.add(student);

        return student;

    }

    public List<Student> getAllStudents() {

        return students;

    }

    public Student updateStudent(String rollNo, Student updated) {

        for(Student s : students){

            if(s.getRollNo().equals(rollNo)){

                s.setName(updated.getName());

                s.setDepartment(updated.getDepartment());

                s.setYear(updated.getYear());

                s.setStatus(updated.getStatus());

                return s;

            }

        }

        return null;

    }

    public void deleteStudent(String rollNo){

        students.removeIf(s -> s.getRollNo().equals(rollNo));

    }

}