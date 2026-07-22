package com.example.smartapp.service;

import com.example.smartapp.model.User;
import com.example.smartapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // ==========================
    // Register User
    // ==========================
    public boolean register(User user) {

        User existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser != null) {
            return false;
        }

        userRepository.save(user);
        return true;
    }

    // ==========================
    // Login User
    // ==========================
    public User login(String username, String password, String role) {

        System.out.println("========== LOGIN DEBUG ==========");
        System.out.println("Entered Username : " + username);
        System.out.println("Entered Password : " + password);
        System.out.println("Entered Role     : " + role);

        User user = userRepository.findByUsername(username);

        if (user == null) {
            System.out.println("User not found in database.");
            return null;
        }

        System.out.println("Database Username : " + user.getUsername());
        System.out.println("Database Password : " + user.getPassword());
        System.out.println("Database Role     : " + user.getRole());

        if (user.getPassword().equals(password)
                && user.getRole().equals(role)) {

            System.out.println("Login Successful");
            return user;

        }

        System.out.println("Password or Role does not match.");
        return null;
    }
}