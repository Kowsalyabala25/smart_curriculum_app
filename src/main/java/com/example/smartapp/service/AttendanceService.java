package com.example.smartapp.service;

import com.example.smartapp.model.Attendance;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AttendanceService {

    private final List<Attendance> attendanceList = new ArrayList<>();

    public Attendance saveAttendance(Attendance attendance) {
        attendanceList.add(attendance);
        return attendance;
    }

    public List<Attendance> getAttendance() {
        return attendanceList;
    }
}