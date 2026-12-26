package com.ReturnLoop.Returnloop.repository;

import com.ReturnLoop.Returnloop.entity.ReturnRequest;
import com.ReturnLoop.Returnloop.enums.ReturnStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ReturnRequestRepository
        extends JpaRepository<ReturnRequest, Long> {

    List<ReturnRequest> findByUser_IdOrderByCreatedAtDesc(
            Long userId
    );

    List<ReturnRequest> findByStatusOrderByCreatedAtDesc(
            ReturnStatus status
    );

    List<ReturnRequest> findByOrderItem_Id(
            Long orderItemId
    );
    @Query("""
    SELECT COALESCE(SUM(r.quantity), 0)
    FROM ReturnRequest r
    WHERE r.orderItem.id = :orderItemId
    AND r.status IN :statuses
    """)
    Long getTotalReservedQuantity(
            @Param("orderItemId") Long orderItemId,
            @Param("statuses") List<ReturnStatus> statuses
    );
}


