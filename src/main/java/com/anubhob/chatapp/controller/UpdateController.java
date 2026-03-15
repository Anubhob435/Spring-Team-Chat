package com.anubhob.chatapp.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.anubhob.chatapp.model.Update;
import com.anubhob.chatapp.repository.UpdateRepository;
import com.anubhob.chatapp.repository.UserRepository;

import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@RestController
public class UpdateController {

    @Autowired
    private UpdateRepository updateRepository;

    @Autowired
    private UserRepository userRepository;

    // Post update
    @PostMapping("/updates")
    public Update postUpdate(@RequestBody Update update) {

        if(userRepository.findByUsername(update.getUsername()).isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "User not registered"
            );
        }
        if(update.getMessage() == null || update.getMessage().isBlank()) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Message cannot be empty"
            );
        }

        update.setTimestamp(LocalDateTime.now());

        return updateRepository.save(update);
    }

    // Get all updates
    @GetMapping("/updates")
    public List<Update> getUpdates() {
        return updateRepository.findAllByOrderByTimestampDesc();
    }

    // Delete update
    @DeleteMapping("/updates/{id}")
    public String deleteUpdate(@PathVariable String id) {

        updateRepository.deleteById(id);

        return "Update deleted successfully";
    }
}