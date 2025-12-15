package com.example.Productos.controller;

import com.example.Productos.model.ProductosModel;
import com.example.Productos.service.ProductosService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Tag(
    name = "Productos - Catálogo Público", 
    description = "API pública de consulta de productos. No requiere autenticación para consultas"
)
public class ProductosController {

    private final ProductosService productosService;



    @GetMapping
    @Operation(
        summary = "Listar todos los productos disponibles",
        description = "Retorna el catálogo completo de productos con información detallada: nombre, precio, descripción, categoría, imagen, stock y rating. Endpoint público, no requiere autenticación"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Catálogo de productos obtenido exitosamente",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ProductosModel.class)
            )
        ),
        @ApiResponse(
            responseCode = "500",
            description = "Error interno del servidor"
        )
    })
    public ResponseEntity<List<ProductosModel>> getAllProducts() {
        return ResponseEntity.ok(productosService.getAllProducts());
    }

    @PostMapping
    @Operation(
        summary = "Crear nuevo producto",
        description = "Endpoint para crear un nuevo producto en el catálogo. Requiere todos los datos del producto incluyendo título, precio, descripción, categoría, imagen, stock y rating"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Producto creado exitosamente"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos - Verifique que todos los campos requeridos estén presentes y sean válidos"
        )
    })
    public ResponseEntity<ProductosModel> createProduct(
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Datos completos del producto a crear",
            required = true,
            content = @Content(
                schema = @Schema(
                    implementation = ProductosModel.class,
                    example = "{\"title\": \"Zapatillas Running\", \"price\": 89.99, \"description\": \"Zapatillas deportivas para running\", \"category\": \"calzado\", \"image\": \"https://example.com/image.jpg\", \"stock\": 25, \"rating\": {\"rate\": 4.3, \"count\": 45}}"
                )
            )
        )
        @RequestBody ProductosModel product
    ) {
        try {
            ProductosModel createdProduct = productosService.createProduct(product);
            return ResponseEntity.ok(createdProduct);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{id}")
    @Operation(
        summary = "Obtener producto por ID",
        description = "Retorna la información completa de un producto específico incluyendo detalles, stock disponible y valoraciones. Útil para páginas de detalle de producto"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Producto encontrado exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado - El ID proporcionado no existe en el sistema"
        )
    })
    public ResponseEntity<ProductosModel> getProductById(
        @Parameter(
            description = "ID único del producto a consultar",
            required = true,
            example = "1"
        )
        @PathVariable Long id
    ) {
        return productosService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    @Operation(
        summary = "Buscar productos por título",
        description = "Realiza una búsqueda de productos que contengan el término especificado en su título. La búsqueda no distingue entre mayúsculas y minúsculas"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Búsqueda realizada exitosamente - Retorna productos que coinciden con el criterio"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Parámetro de búsqueda inválido o vacío"
        )
    })
    public ResponseEntity<List<ProductosModel>> searchProducts(
        @Parameter(
            description = "Término de búsqueda para filtrar productos por título",
            required = true,
            example = "zapatillas"
        )
        @RequestParam String query
    ) {
        return ResponseEntity.ok(productosService.searchProducts(query));
    }

    @GetMapping("/category/{category}")
    @Operation(
        summary = "Listar productos por categoría",
        description = "Filtra y retorna todos los productos de una categoría específica (calzado, ropa, accesorios, etc.)"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Productos de la categoría obtenidos exitosamente"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Categoría no encontrada o sin productos"
        )
    })
    public ResponseEntity<List<ProductosModel>> getProductsByCategory(
        @Parameter(
            description = "Nombre de la categoría a filtrar",
            required = true,
            example = "calzado",
            schema = @Schema(allowableValues = {"calzado", "ropa", "accesorios"})
        )
        @PathVariable String category
    ) {
        return ResponseEntity.ok(productosService.getProductsByCategory(category));
    }

    @GetMapping("/featured")
    @Operation(
        summary = "Obtener productos destacados",
        description = "Retorna una selección de productos destacados o más populares, ideal para mostrar en la página principal"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Productos destacados obtenidos exitosamente"
        )
    })
    public ResponseEntity<List<ProductosModel>> getFeaturedProducts() {
        return ResponseEntity.ok(productosService.getFeaturedProducts());
    }

    @GetMapping("/categories")
    @Operation(
        summary = "Listar todas las categorías disponibles",
        description = "Retorna la lista de todas las categorías de productos existentes en el catálogo. Útil para menús de navegación y filtros"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Lista de categorías obtenida exitosamente",
            content = @Content(
                schema = @Schema(
                    type = "array",
                    example = "[\"calzado\", \"ropa\", \"accesorios\"]"
                )
            )
        )
    })
    public ResponseEntity<List<String>> getAllCategories() {
        return ResponseEntity.ok(productosService.getAllCategories());
    }

   

    @PostMapping("/{id}/verify-stock")
    @Operation(
        summary = "Verificar disponibilidad de stock",
        description = "Verifica si hay suficiente stock disponible de un producto para una cantidad específica. Endpoint de uso interno para el proceso de órdenes"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Verificación completada - Retorna true si hay stock suficiente, false en caso contrario",
            content = @Content(
                schema = @Schema(type = "boolean", example = "true")
            )
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        )
    })
    public ResponseEntity<Boolean> verifyStock(
            @Parameter(
                description = "ID del producto a verificar",
                required = true,
                example = "1"
            )
            @PathVariable Long id,
            @Parameter(
                description = "Cantidad solicitada a verificar",
                required = true,
                example = "5"
            )
            @RequestParam Integer quantity
    ) {
        return ResponseEntity.ok(productosService.verifyStock(id, quantity));
    }

    @PostMapping("/{id}/reduce-stock")
    @Operation(
        summary = "Reducir stock de producto",
        description = "Reduce el stock disponible de un producto en la cantidad especificada. Se utiliza al confirmar una orden. Endpoint de uso interno"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Stock reducido exitosamente"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "No hay suficiente stock disponible o cantidad inválida"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        )
    })
    public ResponseEntity<Void> reduceStock(
            @Parameter(
                description = "ID del producto",
                required = true,
                example = "1"
            )
            @PathVariable Long id,
            @Parameter(
                description = "Cantidad a reducir del stock",
                required = true,
                example = "3"
            )
            @RequestParam Integer quantity
    ) {
        try {
            productosService.reduceStock(id, quantity);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/{id}/restore-stock")
    @Operation(
        summary = "Restaurar stock de producto",
        description = "Incrementa el stock de un producto en la cantidad especificada. Se utiliza al cancelar una orden. Endpoint de uso interno"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Stock restaurado exitosamente"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Cantidad inválida"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Producto no encontrado"
        )
    })
    public ResponseEntity<Void> restoreStock(
            @Parameter(
                description = "ID del producto",
                required = true,
                example = "1"
            )
            @PathVariable Long id,
            @Parameter(
                description = "Cantidad a restaurar al stock",
                required = true,
                example = "2"
            )
            @RequestParam Integer quantity
    ) {
        try {
            productosService.restoreStock(id, quantity);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}