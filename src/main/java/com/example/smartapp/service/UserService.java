package com.example.smartapp.service;

import com.example.smartapp.model.User;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {

    private List<User> users = new ArrayList<>();

    public UserService() {
        // default users (no database)
        users.add(new User("admin", "admin123", "admin"));
        users.add(new User("student", "student123", "student"));
    }

    public boolean validateUser(String username, String password, String role) {
        return users.stream().anyMatch(u ->
                u.getUsername().equals(username) &&
                u.getPassword().equals(password) &&
                u.getRole().equals(role)
        );
    }
}