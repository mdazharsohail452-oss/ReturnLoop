package com.ReturnLoop.Returnloop.dto;

public record ApiResponse<T>(
        boolean success,
        String message,
        T data
) {}

