package com.example.smartapp.model;

public class Student {

    private String rollNo;
    private String name;
    private String department;
    private String year;
    private String status;

    public Student() {}

    public Student(String rollNo,String name,
                   String department,String year,
                   String status) {

        this.rollNo = rollNo;
        this.name = name;
        this.department = department;
        this.year = year;
        this.status = status;
    }

    public String getRollNo() { return rollNo; }
    public void setRollNo(String rollNo) { this.rollNo = rollNo; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}