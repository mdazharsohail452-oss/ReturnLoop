package com.ReturnLoop.Returnloop.dto;


import java.time.LocalDateTime;

public record AdminReturnResponse(
        Long id,
        Integer quantity,
        String reason,
        String status,
        String description,
        LocalDateTime createdAt
) {}
