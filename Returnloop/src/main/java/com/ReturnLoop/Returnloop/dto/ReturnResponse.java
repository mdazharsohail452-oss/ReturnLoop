package com.ReturnLoop.Returnloop.dto;

import com.ReturnLoop.Returnloop.enums.ReturnReason;
import com.ReturnLoop.Returnloop.enums.ReturnStatus;
import java.time.LocalDateTime;
import com.ReturnLoop.Returnloop.dto.ReturnResponse;

public record ReturnResponse(
        Long returnId,
        Long orderItemId,
        Integer quantity,
        ReturnReason reason,
        String description,
        ReturnStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
