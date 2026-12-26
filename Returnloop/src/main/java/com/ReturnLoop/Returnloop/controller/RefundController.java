
package com.ReturnLoop.Returnloop.controller;

import com.ReturnLoop.Returnloop.dto.RefundResponse;
import com.ReturnLoop.Returnloop.service.ReturnService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/refunds")
public class RefundController {

    private final ReturnService returnService;

    public RefundController(ReturnService returnService) {
        this.returnService = returnService;
    }

    // Get refunds belonging to logged-in customer
    @GetMapping("/my")
    public ResponseEntity<List<RefundResponse>> getMyRefunds() {

        List<RefundResponse> refunds =
                returnService.getMyRefunds();

        return ResponseEntity.ok(refunds);
    }
}

