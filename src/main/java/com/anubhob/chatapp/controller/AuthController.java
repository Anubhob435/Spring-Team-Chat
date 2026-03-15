package com.anubhob.chatapp.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.anubhob.chatapp.model.User;
import com.anubhob.chatapp.repository.UserRepository;

@RestController
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // Signup
    @PostMapping("/signup")
    public User signup(@RequestBody User user) {
        return userRepository.save(user);
    }

    // Helpful response for accidental browser GET requests
    @GetMapping("/signup")
    public String signupGet() {
        return "Use POST /signup with JSON body: {username, email, password}";
    }

    // Login
    @PostMapping("/login")
    public String login(@RequestBody User loginUser) {

        Optional<User> user = userRepository.findByUsername(loginUser.getUsername());

        if(user.isPresent()) {
            if(user.get().getPassword().equals(loginUser.getPassword())) {
                return "Login Successful";
            } else {
                return "Invalid Password";
            }
        }

        return "User Not Found";
    }

    // Helpful response for accidental browser GET requests
    @GetMapping("/login")
    public String loginGet() {
        return "Use POST /login with JSON body: {username, password}";
    }
}