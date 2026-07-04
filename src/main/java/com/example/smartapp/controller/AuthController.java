package com.example.smartapp.controller;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> request) {

        String username = request.get("username");
        String password = request.get("password");
        String role = request.get("role");

        Map<String, String> response = new HashMap<>();

        // Admin Login
        if ("admin".equals(role)
                && "admin".equals(username)
                && "admin123".equals(password)) {

            response.put("status", "success");
            response.put("message", "Admin Login Successful");
            response.put("role", "admin");
        }

        // Student Login
        else if ("student".equals(role)
                && "student".equals(username)
                && "student123".equals(password)) {

            response.put("status", "success");
            response.put("message", "Student Login Successful");
            response.put("role", "student");
        }

        else {

            response.put("status", "failed");
            response.put("message", "Invalid Username or Password");
        }

        return response;
    }

    @GetMapping
    public String test() {
        return "Auth API Working";
    }
}