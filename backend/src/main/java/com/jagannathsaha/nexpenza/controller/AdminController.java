package com.jagannathsaha.nexpenza.controller;

import com.jagannathsaha.nexpenza.model.Role;
import com.jagannathsaha.nexpenza.model.User;
import com.jagannathsaha.nexpenza.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')") // 🔥 only ADMIN can access
public class AdminController {

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ GET all users
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // ✅ Promote user to ADMIN
    @PutMapping("/users/{id}/promote")
    public ResponseEntity<User> promoteUser(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole(Role.ADMIN);

        userRepository.save(user);

        return ResponseEntity.ok(user);
    }
}