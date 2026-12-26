package com.ReturnLoop.Returnloop.repository;

import com.ReturnLoop.Returnloop.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OrderRepository
        extends JpaRepository<Order, Long> {

    List<Order> findByUser_Id(Long userId);

    List<Order> findByUser_IdOrderByCreatedAtDesc(
            Long userId
    );

    Optional<Order> findByIdAndUser_Id(Long id, Long userId);


}
