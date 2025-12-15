package com.example.Acciones.service;

import com.example.Acciones.client.ProductServiceClient;
import com.example.Acciones.dto.*;
import com.example.Acciones.model.Order;
import com.example.Acciones.model.OrderItem;
import com.example.Acciones.repository.AccionesRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AccionesService {

    private final AccionesRepository accionesRepository;
    private final ProductServiceClient productServiceClient;

    @Transactional
    public Order createOrder(CreateOrderDTO createOrderDTO, String username) {
        log.info("=== 🚨 INICIANDO CREACIÓN DE ORDEN ===");
        log.info("📝 Usuario: {}", username);
        log.info("📦 Items recibidos: {}", createOrderDTO.getItems());

        try {
            List<OrderItem> items = new ArrayList<>();
            double total = 0.0;

            for (CreateOrderDTO.OrderItemDTO itemDTO : createOrderDTO.getItems()) {
                log.info("🔄 Procesando item - ProductId: {}, Cantidad: {}", itemDTO.getProductId(), itemDTO.getQuantity());
                
                // 1. Obtener producto
                log.info("📞 Llamando a productServiceClient.getProductById({})", itemDTO.getProductId());
                ProductoDTO product = null;
                try {
                    product = productServiceClient.getProductById(itemDTO.getProductId()).block();
                    if (product != null) {
                        log.info("✅ Producto obtenido - ID: {}, Título: {}, Precio: ${}, Stock: {}", 
                                product.getId(), product.getTitle(), product.getPrice(), product.getStock());
                    } else {
                        log.error("❌ Producto NULL recibido para ID: {}", itemDTO.getProductId());
                    }
                } catch (Exception e) {
                    log.error("💥 ERROR obteniendo producto {}: {}", itemDTO.getProductId(), e.getMessage());
                    throw new RuntimeException("Error obteniendo producto: " + e.getMessage());
                }

                if (product == null) {
                    log.error("❌ PRODUCTO NO ENCONTRADO - ID: {}", itemDTO.getProductId());
                    throw new RuntimeException("Producto no encontrado: " + itemDTO.getProductId());
                }

                // 2. Verificar stock
                log.info("📊 Verificando stock - Producto: {}, Cantidad solicitada: {}", product.getTitle(), itemDTO.getQuantity());
                Boolean stockAvailable = null;
                try {
                    stockAvailable = productServiceClient.verifyStock(itemDTO.getProductId(), itemDTO.getQuantity()).block();
                    log.info("📦 Resultado verificación stock: {}", stockAvailable);
                } catch (Exception e) {
                    log.error("💥 ERROR verificando stock para producto {}: {}", itemDTO.getProductId(), e.getMessage());
                    throw new RuntimeException("Error verificando stock: " + e.getMessage());
                }

                if (!Boolean.TRUE.equals(stockAvailable)) {
                    log.error("❌ STOCK INSUFICIENTE - Producto: {}, Stock disponible: {}, Cantidad solicitada: {}", 
                            product.getTitle(), product.getStock(), itemDTO.getQuantity());
                    throw new RuntimeException("Stock insuficiente para: " + product.getTitle());
                }

                // 3. Crear order item
                OrderItem orderItem = OrderItem.builder()
                        .productId(product.getId())
                        .productTitle(product.getTitle())
                        .price(product.getPrice())
                        .quantity(itemDTO.getQuantity())
                        .subtotal(product.getPrice() * itemDTO.getQuantity())
                        .build();

                items.add(orderItem);
                total += orderItem.getSubtotal();
                log.info("✅ Item agregado - Producto: {}, Cantidad: {}, Subtotal: ${}", 
                        product.getTitle(), itemDTO.getQuantity(), orderItem.getSubtotal());
            }

            // 4. Crear orden
            log.info("💰 Total de la orden: ${}", total);
            Order order = Order.builder()
                    .username(username)
                    .items(items)
                    .total(total)
                    .status("PENDING")
                    .createdAt(LocalDateTime.now())
                    .build();

            // 5. Establecer relación bidireccional
            items.forEach(item -> item.setOrder(order));

            // 6. Guardar orden
            log.info("💾 Guardando orden en la base de datos...");
            Order savedOrder = accionesRepository.save(order);
            log.info("🎉 ORDEN CREADA EXITOSAMENTE - ID: {}, Total: ${}, Items: {}", 
                    savedOrder.getId(), savedOrder.getTotal(), savedOrder.getItems().size());

            // 7. Reducir stock
            log.info("📉 Reduciendo stock de productos...");
            for (CreateOrderDTO.OrderItemDTO itemDTO : createOrderDTO.getItems()) {
                try {
                    log.info("🔻 Reduciendo stock - Producto: {}, Cantidad: {}", itemDTO.getProductId(), itemDTO.getQuantity());
                    productServiceClient.reduceStock(itemDTO.getProductId(), itemDTO.getQuantity()).block();
                    log.info("✅ Stock reducido exitosamente - Producto: {}", itemDTO.getProductId());
                } catch (Exception e) {
                    log.error("⚠️ ERROR reduciendo stock para producto {}: {}", itemDTO.getProductId(), e.getMessage());
                    // No lanzar excepción aquí para no revertir la orden completa
                }
            }

            log.info("🎊 PROCESO DE ORDEN COMPLETADO EXITOSAMENTE");
            return savedOrder;

        } catch (RuntimeException e) {
            log.error("💥 ERROR CRÍTICO creando orden: {}", e.getMessage());
            log.error("📋 Stack trace completo:", e);
            throw e;
        }
    }

    public List<Order> getMyOrders(String username) {
        log.info("👤 Obteniendo órdenes del usuario: {}", username);
        List<Order> orders = accionesRepository.findByUsernameOrderByCreatedAtDesc(username);
        log.info("📋 Órdenes encontradas: {}", orders.size());
        return orders;
    }

    public Optional<Order> getMyOrderById(Long id, String username) {
        log.info("🔍 Buscando orden ID: {} para usuario: {}", id, username);
        Optional<Order> order = accionesRepository.findByIdAndUsername(id, username);
        log.info("📄 Orden {} encontrada", order.isPresent() ? "SÍ" : "NO");
        return order;
    }

    @Transactional
    public Order cancelOrder(Long id, String username) {
        log.info("❌ Cancelando orden ID: {} para usuario: {}", id, username);

        Order order = accionesRepository.findByIdAndUsername(id, username)
                .orElseThrow(() -> {
                    log.error("📛 Orden no encontrada - ID: {}, Usuario: {}", id, username);
                    return new RuntimeException("Orden no encontrada");
                });

        if (!"PENDING".equals(order.getStatus())) {
            log.error("🚫 No se puede cancelar orden - Estado actual: {}", order.getStatus());
            throw new RuntimeException("Solo se pueden cancelar órdenes pendientes");
        }

        order.setStatus("CANCELLED");
        order.setUpdatedAt(LocalDateTime.now());
        Order updated = accionesRepository.save(order);
        log.info("✅ Orden cancelada - ID: {}", id);

        log.info("🔄 Restaurando stock...");
        for (OrderItem item : order.getItems()) {
            try {
                log.info("🔺 Restaurando stock - Producto: {}, Cantidad: {}", item.getProductId(), item.getQuantity());
                productServiceClient.restoreStock(item.getProductId(), item.getQuantity()).block();
                log.info("✅ Stock restaurado - Producto: {}", item.getProductId());
            } catch (Exception e) {
                log.error("⚠️ ERROR restaurando stock para producto {}: {}", item.getProductId(), e.getMessage());
            }
        }

        log.info("🎯 Cancelación de orden completada");
        return updated;
    }

    public List<Order> getAllOrders() {
        log.info("👔 Vendedor: Obteniendo todas las órdenes");
        List<Order> orders = accionesRepository.findAll();
        log.info("📊 Total de órdenes en sistema: {}", orders.size());
        return orders;
    }

    public Optional<Order> getOrderById(Long id) {
        log.info("🔍 Vendedor: Obteniendo orden ID: {}", id);
        Optional<Order> order = accionesRepository.findById(id);
        log.info("📄 Orden {} encontrada", order.isPresent() ? "SÍ" : "NO");
        return order;
    }

    public SalesReportDTO getSalesReport() {
        log.info("📈 Generando reporte de ventas");

        Long totalOrders = accionesRepository.count();
        Long completedOrders = accionesRepository.countByStatus("COMPLETED");
        Long pendingOrders = accionesRepository.countByStatus("PENDING");
        Long cancelledOrders = accionesRepository.countByStatus("CANCELLED");

        Double totalRevenue = accionesRepository.findByStatus("COMPLETED").stream()
                .mapToDouble(Order::getTotal)
                .sum();

        log.info("📊 Reporte generado - Total órdenes: {}, Completadas: {}, Pendientes: {}, Canceladas: {}, Ingresos: ${}",
                totalOrders, completedOrders, pendingOrders, cancelledOrders, totalRevenue);

        return SalesReportDTO.builder()
                .totalOrders(totalOrders)
                .totalRevenue(totalRevenue)
                .completedOrders(completedOrders)
                .pendingOrders(pendingOrders)
                .cancelledOrders(cancelledOrders)
                .build();
    }
}