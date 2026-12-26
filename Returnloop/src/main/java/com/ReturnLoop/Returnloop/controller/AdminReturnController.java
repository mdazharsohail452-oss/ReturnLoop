
package com.ReturnLoop.Returnloop.controller;

import com.ReturnLoop.Returnloop.dto.AdminReturnResponse;
import com.ReturnLoop.Returnloop.entity.AuditLog;
import com.ReturnLoop.Returnloop.entity.Refund;
import com.ReturnLoop.Returnloop.entity.ReturnRequest;
import com.ReturnLoop.Returnloop.service.ReturnService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/returns/admin")
public class AdminReturnController {

    private final ReturnService returnService;

    public AdminReturnController(ReturnService returnService) {
        this.returnService = returnService;
    }

    // Get all return requests
    @GetMapping("/all")
    public ResponseEntity<List<AdminReturnResponse>> getAllReturns() {
        return ResponseEntity.ok(returnService.getAllReturnRequests());
    }
    // Approve return request
    @PutMapping("/{id}/approve")
    public ResponseEntity<ReturnRequest> approveReturn(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                returnService.approveReturn(id)
        );
    }

    // Reject return request
    @PutMapping("/{id}/reject")
    public ResponseEntity<ReturnRequest> rejectReturn(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                returnService.rejectReturn(id)
        );
    }

    // Mark item as received
    @PutMapping("/{id}/received")
    public ResponseEntity<ReturnRequest> markItemReceived(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                returnService.markItemReceived(id)
        );
    }

    // Process simulated refund
    @PostMapping("/{id}/refund")
    public ResponseEntity<Refund> processRefund(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                returnService.processRefund(id)
        );
    }

    // Get audit history
    @GetMapping("/{id}/audit")
    public ResponseEntity<List<AuditLog>> getAuditHistory(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                returnService.getAuditHistory(id)
        );
    }
}
