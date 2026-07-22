package com.example.smartapp.controller;

import com.example.smartapp.model.User;
import com.example.smartapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {

        Map<String, String> response = new HashMap<>();

        boolean result = userService.register(user);

        if (result) {
            response.put("status", "success");
            response.put("message", "Registration Successful");
        } else {
            response.put("status", "failed");
            response.put("message", "Username already exists");
        }

        return response;
    }

    @PostMapping("/login")
public Map<String, String> login(@RequestBody User user) {

    System.out.println("=================================");
    System.out.println("Username: " + user.getUsername());
    System.out.println("Password: " + user.getPassword());
    System.out.println("Role: " + user.getRole());

    Map<String, String> response = new HashMap<>();

    User loggedUser = userService.login(
            user.getUsername(),
            user.getPassword(),
            user.getRole()
    );

    if (loggedUser != null) {

        System.out.println("LOGIN SUCCESS");

        response.put("status", "success");
        response.put("role", loggedUser.getRole());
        response.put("message", "Login Successful");

    } else {

        System.out.println("LOGIN FAILED");

        response.put("status", "failed");
        response.put("message", "Invalid Username, Password or Role");

    }

    return response;
}

}