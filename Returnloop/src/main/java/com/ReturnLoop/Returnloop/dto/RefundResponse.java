package com.ReturnLoop.Returnloop.dto;

import com.ReturnLoop.Returnloop.enums.RefundStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record RefundResponse(
        Long refundId,
        Long returnId,
        BigDecimal amount,
        RefundStatus status,
        String transactionReference,
        LocalDateTime processedAt
) {}
