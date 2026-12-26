
package com.ReturnLoop.Returnloop.repository;

import com.ReturnLoop.Returnloop.entity.Refund;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RefundRepository extends JpaRepository<Refund, Long> {

    Optional<Refund> findByReturnRequest_Id(Long returnRequestId);

    boolean existsByReturnRequest_Id(Long returnRequestId);

    List<Refund> findByReturnRequest_User_IdOrderByProcessedAtDesc(
            Long userId
    );

}
