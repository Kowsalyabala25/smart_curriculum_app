package com.example.smartapp.controller;

import com.example.smartapp.model.Attendance;
import com.example.smartapp.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService service;

    @PostMapping
    public Attendance markAttendance(@RequestBody Attendance attendance) {
        return service.saveAttendance(attendance);
    }

    @GetMapping
    public List<Attendance> getAttendance() {
        return service.getAttendance();
    }
}