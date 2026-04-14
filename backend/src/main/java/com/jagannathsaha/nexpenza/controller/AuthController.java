package com.jagannathsaha.nexpenza.controller;

import com.jagannathsaha.nexpenza.dto.RegisterRequestDTO;
import com.jagannathsaha.nexpenza.model.User;
import com.jagannathsaha.nexpenza.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.jagannathsaha.nexpenza.dto.LoginRequestDTO;
import com.jagannathsaha.nexpenza.security.JwtUtil;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import com.jagannathsaha.nexpenza.model.Role;

@RestController
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public String registerUser(@Valid @RequestBody RegisterRequestDTO dto) {

        // 1. Check if user exists
        if (userRepository.findByUsername(dto.getUsername()).isPresent()) {
            return "Username already exists";
        }

        // 2. Create user
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole(Role.USER); // 🔥 ADD THIS

        // 3. Save
        userRepository.save(user);

        return "User registered successfully";
    }

    @PostMapping("/login")
    public String login(@Valid @RequestBody LoginRequestDTO dto) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        dto.getUsername(),
                        dto.getPassword()
                )
        );

        if (authentication.isAuthenticated()) {
            return jwtUtil.generateToken(dto.getUsername());
        } else {
            throw new RuntimeException("Invalid credentials");
        }
    }
}