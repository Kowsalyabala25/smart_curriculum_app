package com.example.smartapp.model;

public class Attendance {

    private String rollNo;
    private String name;
    private String status;

    public Attendance() {
    }

    public Attendance(String rollNo, String name, String status) {
        this.rollNo = rollNo;
        this.name = name;
        this.status = status;
    }

    public String getRollNo() {
        return rollNo;
    }

    public void setRollNo(String rollNo) {
        this.rollNo = rollNo;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}