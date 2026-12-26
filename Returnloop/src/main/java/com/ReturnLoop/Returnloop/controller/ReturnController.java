
package com.ReturnLoop.Returnloop.controller;

import com.ReturnLoop.Returnloop.dto.CreateReturnRequest;
import com.ReturnLoop.Returnloop.dto.ReturnResponse;
import com.ReturnLoop.Returnloop.service.ReturnService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/returns")
public class ReturnController {

    private final ReturnService returnService;

    public ReturnController(ReturnService returnService) {
        this.returnService = returnService;
    }

    @PostMapping
    public ResponseEntity<ReturnResponse> createReturnRequest(
            @Valid @RequestBody CreateReturnRequest request) {

        ReturnResponse response =
                returnService.createReturnRequest(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/my")
    public ResponseEntity<List<ReturnResponse>> getMyReturnRequests() {

        List<ReturnResponse> requests =
                returnService.getMyReturnRequests();

        return ResponseEntity.ok(requests);
    }
}
