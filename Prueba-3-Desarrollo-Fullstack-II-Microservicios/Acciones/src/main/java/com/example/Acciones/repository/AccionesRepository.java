package com.example.Acciones.repository;

import com.example.Acciones.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AccionesRepository extends JpaRepository<Order, Long> {
    
    List<Order> findByUsernameOrderByCreatedAtDesc(String username);
    
    Optional<Order> findByIdAndUsername(Long id, String username);
    
    List<Order> findByStatus(String status);
    
    List<Order> findByCreatedAtBetween(LocalDateTime start, LocalDateTime end);
    
    Long countByStatus(String status);
}