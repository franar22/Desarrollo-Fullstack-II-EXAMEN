package com.example.Admin.service;

import com.example.Admin.client.ProductServiceClient;
import com.example.Admin.dto.*;
import com.example.Admin.model.User;   
import com.example.Admin.model.Role;  
import com.example.Admin.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminService {

    private final AdminRepository adminRepository;
    private final ProductServiceClient productServiceClient;



    public Flux<ProductoDTO> getAllProducts() {
        log.info("Admin: Obteniendo todos los productos");
        return productServiceClient.getAllProducts();
    }

    public Mono<ProductoDTO> getProductById(Long id) {
        log.info("Admin: Obteniendo producto ID: {}", id);
        return productServiceClient.getProductById(id);
    }

    public Mono<ProductoDTO> createProduct(ProductoDTO productoDTO) {
        log.info("Admin: Creando producto: {}", productoDTO.getTitle());
        return productServiceClient.createProduct(productoDTO);
    }

    public Mono<ProductoDTO> updateProduct(Long id, ProductoDTO productoDTO) {
        log.info("Admin: Actualizando producto ID: {}", id);
        return productServiceClient.updateProduct(id, productoDTO);
    }

    public Mono<Void> deleteProduct(Long id) {
        log.info("Admin: Eliminando producto ID: {}", id);
        return productServiceClient.deleteProduct(id);
    }

    // ============ GESTIÓN DE USUARIOS ============

    public List<UserDTO> getAllUsers() {
        log.info("Admin: Obteniendo todos los usuarios");
        return adminRepository.findAll().stream()
                .map(this::convertToUserDTO)
                .collect(Collectors.toList());
    }

    public Optional<UserDTO> getUserById(Integer id) {
        log.info("Admin: Obteniendo usuario ID: {}", id);
        return adminRepository.findById(id)
                .map(this::convertToUserDTO);
    }

    public List<UserDTO> getUsersByRole(String role) {
        log.info("Admin: Obteniendo usuarios con rol: {}", role);
        Role roleEnum = Role.valueOf(role.toUpperCase());
        return adminRepository.findByRole(roleEnum).stream()
                .map(this::convertToUserDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public UserDTO changeUserRole(Integer userId, String newRole) {
        log.info("Admin: Cambiando rol del usuario ID: {} a {}", userId, newRole);
        User user = adminRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        Role roleEnum = Role.valueOf(newRole.toUpperCase());
        user.setRole(roleEnum);
        User updated = adminRepository.save(user);
        
        log.info("Rol actualizado exitosamente");
        return convertToUserDTO(updated);
    }

    @Transactional
    public void deleteUser(Integer userId) {
        log.info("Admin: Eliminando usuario ID: {}", userId);
        if (!adminRepository.existsById(userId)) {
            throw new RuntimeException("Usuario no encontrado");
        }
        adminRepository.deleteById(userId);
        log.info("Usuario eliminado exitosamente");
    }


    public DashboardDTO getDashboard() {
        log.info("Admin: Generando dashboard");
        
        Long totalUsers = adminRepository.count();
        Long adminCount = adminRepository.countByRole(Role.ADMIN);
        Long vendedorCount = adminRepository.countByRole(Role.VENDEDOR);
        Long userCount = adminRepository.countByRole(Role.USER);
        
        Long totalProducts = productServiceClient.getAllProducts()
                .count()
                .block();

        return DashboardDTO.builder()
                .totalProducts(totalProducts != null ? totalProducts : 0L)
                .totalUsers(totalUsers)
                .totalOrders(0L)
                .totalRevenue(0.0)
                .adminCount(adminCount)
                .vendedorCount(vendedorCount)
                .userCount(userCount)
                .build();
    }


    private UserDTO convertToUserDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .username(user.getUsername())
                .firstname(user.getFirstname())
                .lastname(user.getLastname())
                .role(user.getRole().name())
                .build();
    }
}