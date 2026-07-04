package com.example.smartapp.controller;

import com.example.smartapp.model.Student;
import com.example.smartapp.service.StudentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return service.addStudent(student);
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return service.getAllStudents();
    }

    @PutMapping("/{rollNo}")
    public Student updateStudent(@PathVariable String rollNo,
                                 @RequestBody Student student) {
        return service.updateStudent(rollNo, student);
    }

    @DeleteMapping("/{rollNo}")
    public String deleteStudent(@PathVariable String rollNo) {
        service.deleteStudent(rollNo);
        return "Deleted Successfully";
    }

}