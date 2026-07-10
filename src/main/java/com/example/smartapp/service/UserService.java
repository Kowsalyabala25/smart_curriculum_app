package com.example.smartapp.service;

import com.example.smartapp.model.User;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {

    private final List<User> users = new ArrayList<>();

    public UserService() {

        // Default Admin
        users.add(new User("admin", "admin123", "admin"));

        // Default Student
        users.add(new User("student", "student123", "student"));

        // Default Faculty
        users.add(new User("faculty", "faculty123", "faculty"));

        // Default Parent
        users.add(new User("parent", "parent123", "parent"));

    }

    // ==========================
    // Register User
    // ==========================

    public boolean register(User user) {

        for (User u : users) {

            if (u.getUsername().equalsIgnoreCase(user.getUsername())) {

                return false;

            }

        }

        users.add(user);

        return true;

    }

    // ==========================
    // Login User
    // ==========================

    public User login(String username, String password, String role) {

        for (User user : users) {

            if (user.getUsername().equals(username)
                    && user.getPassword().equals(password)
                    && user.getRole().equalsIgnoreCase(role)) {

                return user;

            }

        }

        return null;

    }

}