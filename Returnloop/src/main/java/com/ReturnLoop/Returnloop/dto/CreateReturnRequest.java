package com.ReturnLoop.Returnloop.dto;

import com.ReturnLoop.Returnloop.enums.ReturnReason;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record CreateReturnRequest(

        @NotNull(message = "Order item ID is required")
        @Positive(message = "Order item ID must be positive")
        Long orderItemId,

        @NotNull(message = "Quantity is required")
        @Positive(message = "Quantity must be greater than zero")
        Integer quantity,

        @NotNull(message = "Return reason is required")
        ReturnReason reason,

        @Size(max = 1000, message = "Description cannot exceed 1000 characters")
        String description

) {}

