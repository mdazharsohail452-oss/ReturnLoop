
package com.ReturnLoop.Returnloop.service;

import com.ReturnLoop.Returnloop.dto.AdminReturnResponse;
import com.ReturnLoop.Returnloop.dto.CreateReturnRequest;
import com.ReturnLoop.Returnloop.dto.ReturnResponse;
import com.ReturnLoop.Returnloop.entity.*;
import com.ReturnLoop.Returnloop.enums.RefundStatus;
import com.ReturnLoop.Returnloop.enums.ReturnStatus;
import com.ReturnLoop.Returnloop.repository.*;
import com.ReturnLoop.Returnloop.dto.RefundResponse;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;


@Service
public class ReturnService {

    private final ReturnRequestRepository returnRequestRepository;
    private final OrderItemRepository orderItemRepository;
    private final UserRepository userRepository;
    private final RefundRepository refundRepository;
    private final AuditLogRepository auditLogRepository;

    public ReturnService(
            ReturnRequestRepository returnRequestRepository,
            OrderItemRepository orderItemRepository,
            UserRepository userRepository,
            RefundRepository refundRepository,
            AuditLogRepository auditLogRepository) {

        this.returnRequestRepository = returnRequestRepository;
        this.orderItemRepository = orderItemRepository;
        this.userRepository = userRepository;
        this.refundRepository = refundRepository;
        this.auditLogRepository = auditLogRepository;
    }

    // creating RETURN REQUEST
    @Transactional
    public ReturnResponse createReturnRequest(CreateReturnRequest request) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        OrderItem orderItem = orderItemRepository.findById(request.orderItemId())
                .orElseThrow(() -> new RuntimeException("Order item not found"));

        if (!orderItem.getOrder().getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You cannot return another user's item");
        }

        Long previousQuantity =
                returnRequestRepository.getTotalReservedQuantity(
                        orderItem.getId(),
                        List.of(
                                ReturnStatus.RETURN_REQUESTED,
                                ReturnStatus.APPROVED,
                                ReturnStatus.ITEM_RECEIVED,
                                ReturnStatus.REFUND_PROCESSED,
                                ReturnStatus.COMPLETED
                        )
                );

        if (previousQuantity == null) {
            previousQuantity = 0L;
        }

        long availableQuantity =
                orderItem.getQuantity() - previousQuantity;

        if (request.quantity() > availableQuantity) {
            throw new RuntimeException(
                    "Return quantity exceeds available quantity");
        }

        ReturnRequest returnRequest = new ReturnRequest();

        returnRequest.setOrderItem(orderItem);
        returnRequest.setUser(user);
        returnRequest.setQuantity(request.quantity());
        returnRequest.setReason(request.reason());
        returnRequest.setDescription(request.description());
        returnRequest.setStatus(ReturnStatus.RETURN_REQUESTED);

        ReturnRequest saved = returnRequestRepository.save(returnRequest);

        return mapToResponse(saved);
    }

    // approving  RETURN
    @Transactional
    public ReturnRequest approveReturn(Long returnId) {

        ReturnRequest request = returnRequestRepository.findById(returnId)
                .orElseThrow(() ->
                        new RuntimeException("Return request not found"));

        if (request.getStatus() != ReturnStatus.RETURN_REQUESTED) {
            throw new RuntimeException(
                    "Only pending return requests can be approved");
        }

        ReturnStatus oldStatus = request.getStatus();

        request.setStatus(ReturnStatus.APPROVED);

        saveAuditLog(
                request,
                "RETURN_APPROVED",
                oldStatus,
                ReturnStatus.APPROVED
        );

        return returnRequestRepository.save(request);
    }

    // REJECT RETURN
    @Transactional
    public ReturnRequest rejectReturn(Long returnId) {

        ReturnRequest request = returnRequestRepository.findById(returnId)
                .orElseThrow(() ->
                        new RuntimeException("Return request not found"));

        if (request.getStatus() != ReturnStatus.RETURN_REQUESTED) {
            throw new RuntimeException(
                    "Only pending return requests can be rejected");
        }

        ReturnStatus oldStatus = request.getStatus();

        request.setStatus(ReturnStatus.REJECTED);

        saveAuditLog(
                request,
                "RETURN_REJECTED",
                oldStatus,
                ReturnStatus.REJECTED
        );

        return returnRequestRepository.save(request);
    }

    // view  ALL RETURNS - ADMIN
    @Transactional(readOnly = true)
    public List<ReturnResponse> getMyReturnRequests() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return returnRequestRepository
                .findByUser_IdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    //  ITEM RECEIVED amrking
    @Transactional
    public ReturnRequest markItemReceived(Long returnId) {

        ReturnRequest request = returnRequestRepository.findById(returnId)
                .orElseThrow(() ->
                        new RuntimeException("Return request not found"));

        if (request.getStatus() != ReturnStatus.APPROVED) {
            throw new RuntimeException(
                    "Only approved returns can be marked as received");
        }

        ReturnStatus oldStatus = request.getStatus();

        request.setStatus(ReturnStatus.ITEM_RECEIVED);

        saveAuditLog(
                request,
                "ITEM_RECEIVED",
                oldStatus,
                ReturnStatus.ITEM_RECEIVED
        );

        return returnRequestRepository.save(request);
    }

    @Transactional
    public Refund processRefund(Long returnId) {

        ReturnRequest request = returnRequestRepository.findById(returnId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Return request not found"));

        if (request.getStatus() != ReturnStatus.ITEM_RECEIVED) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only received items can be refunded"
            );
        }

        // Prevent duplicate refunds
        if (refundRepository.existsByReturnRequest_Id(returnId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Refund already processed"
            );
        }

        // Calculating refund amount
        OrderItem item = request.getOrderItem();

        BigDecimal amount = item.getUnitPrice()
                .multiply(BigDecimal.valueOf(request.getQuantity()));

        // Creating refund record
        Refund refund = new Refund();

        refund.setReturnRequest(request);
        refund.setAmount(amount);
        refund.setStatus(RefundStatus.SUCCESS);
        refund.setTransactionReference(
                "SIM-" + UUID.randomUUID());
        refund.setProcessedAt(LocalDateTime.now());

        Refund savedRefund = refundRepository.save(refund);

        // Updating return status
        ReturnStatus oldStatus = request.getStatus();

        request.setStatus(ReturnStatus.REFUND_PROCESSED);

        saveAuditLog(
                request,
                "REFUND_PROCESSED",
                oldStatus,
                ReturnStatus.REFUND_PROCESSED
        );

        return savedRefund;
    }

    //  AUDIT LOG METHOD
    private void saveAuditLog(
            ReturnRequest request,
            String action,
            ReturnStatus oldStatus,
            ReturnStatus newStatus) {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User actor = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        AuditLog log = new AuditLog();

        log.setReturnRequest(request);
        log.setActor(actor);
        log.setAction(action);
        log.setOldStatus(oldStatus.name());
        log.setNewStatus(newStatus.name());
        log.setCreatedAt(LocalDateTime.now());

        System.out.println("Saving audit log: " + action);
        auditLogRepository.save(log);
    }

    @Transactional(readOnly = true)
    public List<AuditLog> getAuditHistory(Long returnId) {

        // Checking whether return request exists
        returnRequestRepository.findById(returnId)
                .orElseThrow(() ->
                        new RuntimeException("Return request not found"));

        // Fetching audit history in chronological order
        return auditLogRepository
                .findByReturnRequest_IdOrderByCreatedAtAsc(returnId);
    }
    private ReturnResponse mapToResponse(ReturnRequest request) {

        OrderItem item = request.getOrderItem();

        return new ReturnResponse(
                request.getId(),
                item.getId(),
                request.getQuantity(),
                request.getReason(),
                request.getDescription(),
                request.getStatus(),
                request.getCreatedAt(),
                request.getUpdatedAt()
        );
    }
    // Get all return requests - ADMIN
    public List<AdminReturnResponse> getAllReturnRequests() {
        return returnRequestRepository.findAll()
                .stream()
                .map(request -> new AdminReturnResponse(
                        request.getId(),
                        request.getQuantity(),
                        request.getReason().name(),
                        request.getStatus().name(),
                        request.getDescription(),
                        request.getCreatedAt()
                ))
                .toList();
    }
    // Get refunds belonging to logged-in customer
    @Transactional(readOnly = true)
    public List<RefundResponse> getMyRefunds() {

        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return refundRepository
                .findByReturnRequest_User_IdOrderByProcessedAtDesc(
                        user.getId()
                )
                .stream()
                .map(refund -> new RefundResponse(
                        refund.getId(),
                        refund.getReturnRequest().getId(),
                        refund.getAmount(),
                        refund.getStatus(),
                        refund.getTransactionReference(),
                        refund.getProcessedAt()
                ))
                .toList();
    }

}
