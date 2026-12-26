package com.ReturnLoop.Returnloop.repository;

import com.ReturnLoop.Returnloop.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AuditLogRepository
        extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByReturnRequest_IdOrderByCreatedAtAsc(
            Long returnRequestId
    );
}
