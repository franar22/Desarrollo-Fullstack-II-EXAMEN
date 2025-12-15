package com.example.Admin.controller;

import com.example.Admin.dto.*;
import com.example.Admin.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Tag(
    name = "Admin - Gestión Completa", 
    description = "API de administración para gestión de productos, usuarios y dashboard (Solo Admin)"
)
@SecurityRequirement(name = "bearer-key")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;


    @GetMapping("/products")
    @Operation(
        summary = "Listar todos los productos",
        description = "Obtiene la lista completa de productos del sistema con toda su información detallada"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Lista de productos obtenida exitosamente",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ProductoDTO.class)
            )
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado - Token inválido o expirado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado - Se requiere rol ADMIN"
        ),
        @ApiResponse(
            responseCode = "500",
            description = "Error interno del servidor"
        )
    })
    public Flux<ProductoDTO> getAllProducts() {
        return adminService.getAllProducts();
    }

    @GetMapping("/products/{id}")
    @Operation(
        summary = "Obtener producto por ID",
        description = "Retorna los detalles completos de un producto específico incluyendo stock y estadísticas"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Producto encontrado exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public Mono<ProductoDTO> getProductById(
        @Parameter(description = "ID único del producto", required = true, example = "1")
        @PathVariable Long id
    ) {
        return adminService.getProductById(id);
    }

    @PostMapping("/products")
    @Operation(
        summary = "Crear nuevo producto",
        description = "Crea un nuevo producto en el sistema con toda su información. Requiere datos completos: título, precio, descripción, categoría, imagen, stock y rating"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "201",
            description = "Producto creado exitosamente",
            content = @Content(schema = @Schema(implementation = ProductoDTO.class))
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos - Verifique que todos los campos requeridos estén presentes"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public Mono<ResponseEntity<ProductoDTO>> createProduct(
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Datos del producto a crear",
            required = true,
            content = @Content(
                schema = @Schema(
                    implementation = ProductoDTO.class,
                    example = "{\"title\": \"Zapatillas Nike Air Max\", \"price\": 99.99, \"description\": \"Zapatillas deportivas de alta calidad\", \"category\": \"calzado\", \"image\": \"https://example.com/image.jpg\", \"stock\": 50, \"rating\": {\"rate\": 4.5, \"count\": 120}}"
                )
            )
        )
        @RequestBody ProductoDTO productoDTO
    ) {
        return adminService.createProduct(productoDTO)
                .map(producto -> ResponseEntity.status(HttpStatus.CREATED).body(producto));
    }

    @PutMapping("/products/{id}")
    @Operation(
        summary = "Actualizar producto completo",
        description = "Actualiza toda la información de un producto existente. Permite modificar nombre, precio, descripción, categoría, imagen, stock y rating"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Producto actualizado exitosamente"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public Mono<ProductoDTO> updateProduct(
            @Parameter(description = "ID del producto a actualizar", required = true, example = "1")
            @PathVariable Long id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                description = "Datos actualizados del producto",
                required = true,
                content = @Content(
                    schema = @Schema(
                        implementation = ProductoDTO.class,
                        example = "{\"title\": \"Zapatillas Nike Air Max 2024\", \"price\": 109.99, \"stock\": 30}"
                    )
                )
            )
            @RequestBody ProductoDTO productoDTO
    ) {
        return adminService.updateProduct(id, productoDTO);
    }

    @DeleteMapping("/products/{id}")
    @Operation(
        summary = "Eliminar producto",
        description = "Elimina permanentemente un producto del sistema. Esta acción no se puede deshacer"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "204",
            description = "Producto eliminado exitosamente (sin contenido en respuesta)"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        ),
        @ApiResponse(
            responseCode = "409",
            description = "Conflicto - El producto tiene órdenes asociadas"
        )
    })
    public Mono<ResponseEntity<Void>> deleteProduct(
        @Parameter(description = "ID del producto a eliminar", required = true, example = "1")
        @PathVariable Long id
    ) {
        return adminService.deleteProduct(id)
                .then(Mono.just(ResponseEntity.noContent().<Void>build()));
    }

    // ==================== GESTIÓN DE USUARIOS ====================

    @GetMapping("/users")
    @Operation(
        summary = "Listar todos los usuarios",
        description = "Obtiene la lista completa de usuarios registrados en el sistema con sus roles y estado"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Lista de usuarios obtenida exitosamente"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @GetMapping("/users/{id}")
    @Operation(
        summary = "Obtener usuario por ID",
        description = "Retorna la información detallada de un usuario específico"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Usuario encontrado exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Usuario no encontrado"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public ResponseEntity<UserDTO> getUserById(
        @Parameter(description = "ID único del usuario", required = true, example = "1")
        @PathVariable Integer id
    ) {
        return adminService.getUserById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/users/role/{role}")
    @Operation(
        summary = "Listar usuarios por rol",
        description = "Filtra y retorna usuarios según su rol en el sistema (USER, ADMIN, VENDEDOR)"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Lista de usuarios filtrada exitosamente"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Rol inválido"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public ResponseEntity<List<UserDTO>> getUsersByRole(
        @Parameter(
            description = "Rol de usuario a filtrar",
            required = true,
            example = "USER",
            schema = @Schema(allowableValues = {"USER", "ADMIN", "VENDEDOR"})
        )
        @PathVariable String role
    ) {
        return ResponseEntity.ok(adminService.getUsersByRole(role));
    }

    @PutMapping("/users/{id}/role")
    @Operation(
        summary = "Cambiar rol de usuario",
        description = "Modifica el rol de un usuario existente. Útil para promover usuarios a administradores o vendedores"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Rol actualizado exitosamente"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos o rol no permitido"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Usuario no encontrado"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        )
    })
    public ResponseEntity<UserDTO> changeUserRole(
            @Parameter(description = "ID del usuario", required = true, example = "1")
            @PathVariable Integer id,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                description = "Nuevo rol del usuario",
                required = true,
                content = @Content(
                    schema = @Schema(
                        implementation = ChangeRoleDTO.class,
                        example = "{\"role\": \"ADMIN\"}"
                    )
                )
            )
            @RequestBody ChangeRoleDTO changeRoleDTO
    ) {
        try {
            UserDTO updated = adminService.changeUserRole(id, changeRoleDTO.getRole());
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/users/{id}")
    @Operation(
        summary = "Eliminar usuario",
        description = "Elimina permanentemente un usuario del sistema. Esta acción no se puede deshacer. Las órdenes asociadas se mantienen por integridad de datos"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "204",
            description = "Usuario eliminado exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Usuario no encontrado"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        ),
        @ApiResponse(
            responseCode = "409",
            description = "No se puede eliminar - Usuario tiene órdenes activas"
        )
    })
    public ResponseEntity<Void> deleteUser(
        @Parameter(description = "ID del usuario a eliminar", required = true, example = "1")
        @PathVariable Integer id
    ) {
        try {
            adminService.deleteUser(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ==================== DASHBOARD Y ESTADÍSTICAS ====================

    @GetMapping("/dashboard")
    @Operation(
        summary = "Obtener dashboard administrativo",
        description = "Retorna estadísticas completas del sistema: total de productos, usuarios, órdenes, ventas totales, productos más vendidos, y métricas de rendimiento"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Dashboard obtenido exitosamente con todas las métricas",
            content = @Content(
                schema = @Schema(
                    implementation = DashboardDTO.class,
                    example = "{\"totalProducts\": 150, \"totalUsers\": 1250, \"totalOrders\": 3450, \"totalRevenue\": 125000.50, \"topSellingProducts\": [...], \"recentOrders\": [...]}"
                )
            )
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado"
        ),
        @ApiResponse(
            responseCode = "500",
            description = "Error al generar estadísticas"
        )
    })
    public ResponseEntity<DashboardDTO> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboard());
    }
}