package com.example.Acciones.controller;

import com.example.Acciones.dto.*;
import com.example.Acciones.model.Order;
import com.example.Acciones.service.AccionesService;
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
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/acciones")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AccionesController {

    private final AccionesService accionesService;


    @PostMapping("/client/orders")
    @Tag(name = "Cliente - Gestión de Órdenes")
    @Operation(
        summary = "Crear nueva orden de compra",
        description = "Permite a un cliente crear una nueva orden con uno o varios productos. Valida stock disponible y calcula el total automáticamente"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "201",
            description = "Orden creada exitosamente",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = Order.class)
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos - Verifique los IDs de productos, cantidades o stock insuficiente"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado - Token requerido"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        )
    })
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<Order> createOrder(
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Datos de la orden a crear con lista de productos y cantidades",
            required = true,
            content = @Content(
                schema = @Schema(
                    implementation = CreateOrderDTO.class,
                    example = "{\"items\": [{\"productId\": 1, \"quantity\": 2}, {\"productId\": 3, \"quantity\": 1}]}"
                )
            )
        )
        @RequestBody CreateOrderDTO createOrderDTO
    ) {
        try {
            String username = "usuario1"; 
            Order order = accionesService.createOrder(createOrderDTO, username);
            return ResponseEntity.status(HttpStatus.CREATED).body(order);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/client/orders")
    @Tag(name = "Cliente - Gestión de Órdenes")
    @Operation(
        summary = "Ver todas mis órdenes",
        description = "Retorna la lista completa de órdenes del usuario autenticado, incluyendo estado, fecha, productos y total"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Lista de órdenes obtenida exitosamente"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        )
    })
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<List<Order>> getMyOrders() {
        String username = "usuario1"; 
        return ResponseEntity.ok(accionesService.getMyOrders(username));
    }

    @GetMapping("/client/orders/{id}")
    @Tag(name = "Cliente - Gestión de Órdenes")
    @Operation(
        summary = "Ver detalle de una orden específica",
        description = "Obtiene información completa de una orden incluyendo: productos, cantidades, precios, subtotales, total y estado actual"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Detalle de orden obtenido exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Orden no encontrada o no pertenece al usuario"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        )
    })
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<Order> getMyOrderById(
        @Parameter(
            description = "ID único de la orden a consultar",
            required = true,
            example = "1"
        )
        @PathVariable Long id
    ) {
        String username = "usuario1"; 
        return accionesService.getMyOrderById(id, username)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/client/orders/{id}/cancel")
    @Tag(name = "Cliente - Gestión de Órdenes")
    @Operation(
        summary = "Cancelar una orden",
        description = "Permite cancelar una orden en estado PENDING. Restaura el stock de los productos automáticamente. No se pueden cancelar órdenes COMPLETED o CANCELLED"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Orden cancelada exitosamente y stock restaurado"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "No se puede cancelar - La orden ya está completada o cancelada"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Orden no encontrada o no pertenece al usuario"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        )
    })
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<Order> cancelOrder(
        @Parameter(
            description = "ID de la orden a cancelar",
            required = true,
            example = "1"
        )
        @PathVariable Long id
    ) {
        try {
            String username = "usuario1"; 
            Order order = accionesService.cancelOrder(id, username);
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    

    @GetMapping("/vendedor/orders")
    @Tag(name = "Vendedor - Reportes y Gestión")
    @Operation(
        summary = "Ver todas las órdenes del sistema",
        description = "Endpoint administrativo que retorna todas las órdenes de todos los clientes con información completa. Solo accesible por vendedores y administradores"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Lista completa de órdenes obtenida exitosamente"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "No autenticado"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "Acceso denegado - Se requiere rol VENDEDOR o ADMIN"
        )
    })
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(accionesService.getAllOrders());
    }

    @GetMapping("/vendedor/orders/{id}")
    @Tag(name = "Vendedor - Reportes y Gestión")
    @Operation(
        summary = "Ver detalle completo de cualquier orden",
        description = "Permite a vendedores/administradores ver el detalle de cualquier orden del sistema, sin restricción por usuario"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Detalle de orden obtenido exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Orden no encontrada"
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
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<Order> getOrderById(
        @Parameter(
            description = "ID de la orden a consultar",
            required = true,
            example = "1"
        )
        @PathVariable Long id
    ) {
        return accionesService.getOrderById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/vendedor/reports/sales")
    @Tag(name = "Vendedor - Reportes y Gestión")
    @Operation(
        summary = "Obtener reporte completo de ventas",
        description = "Genera un reporte detallado con métricas de ventas: total de órdenes, ingresos totales, órdenes completadas, pendientes, canceladas y estadísticas adicionales"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Reporte de ventas generado exitosamente",
            content = @Content(
                schema = @Schema(
                    implementation = SalesReportDTO.class,
                    example = "{\"totalOrders\": 150, \"totalRevenue\": 45000.50, \"completedOrders\": 120, \"pendingOrders\": 25, \"cancelledOrders\": 5, \"averageOrderValue\": 300.00}"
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
            description = "Error al generar el reporte"
        )
    })
    @SecurityRequirement(name = "bearer-key")
    public ResponseEntity<SalesReportDTO> getSalesReport() {
        return ResponseEntity.ok(accionesService.getSalesReport());
    }
}