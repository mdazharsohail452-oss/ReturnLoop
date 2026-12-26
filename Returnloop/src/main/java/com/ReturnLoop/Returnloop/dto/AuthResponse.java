package com.ReturnLoop.Returnloop.dto;

public record AuthResponse(
        String message,
        Long userId,
        String name,
        String email,
        String role
) {}