package com.jagannathsaha.nexpenza.dto;

import jakarta.validation.constraints.NotBlank;

public class RegisterRequestDTO {

    @NotBlank
    private String username;

    @NotBlank
    private String password;

    public RegisterRequestDTO() {}

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }
}