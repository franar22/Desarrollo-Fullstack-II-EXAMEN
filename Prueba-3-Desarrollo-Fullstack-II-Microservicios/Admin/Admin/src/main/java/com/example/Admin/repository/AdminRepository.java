package com.example.Admin.repository;

import com.example.Admin.model.Role;
import com.example.Admin.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdminRepository extends JpaRepository<User, Integer> {
    
    Optional<User> findByUsername(String username);
    
    List<User> findByRole(Role role);
    
    Long countByRole(Role role);
    
    boolean existsByUsername(String username);
}