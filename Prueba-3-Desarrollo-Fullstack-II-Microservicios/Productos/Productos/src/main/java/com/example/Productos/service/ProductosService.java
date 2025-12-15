package com.example.Productos.service;

import com.example.Productos.model.ProductosModel;
import com.example.Productos.repository.ProductosRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductosService {

    private final ProductosRepository productosRepository;


    
    public List<ProductosModel> getAllProducts() {
        log.info("Obteniendo todos los productos");
        return productosRepository.findAll();
    }

    public Optional<ProductosModel> getProductById(Long id) {
        log.info("Buscando producto con ID: {}", id);
        return productosRepository.findById(id);
    }

    public List<ProductosModel> searchProducts(String query) {
        log.info("Buscando productos con query: {}", query);
        return productosRepository.searchByTitle(query);
    }

    public ProductosModel createProduct(ProductosModel product) {
    
    if (product.getTitle() == null || product.getTitle().trim().isEmpty()) {
        throw new RuntimeException("El título del producto es requerido");
    }
    if (product.getPrice() == null || product.getPrice() <= 0) {
        throw new RuntimeException("El precio debe ser mayor a 0");
    }
    
    return productosRepository.save(product);
}


    public List<ProductosModel> getProductsByCategory(String category) {
        log.info("Obteniendo productos de categoría: {}", category);
        return productosRepository.findByCategory(category);
    }

    public List<ProductosModel> getFeaturedProducts() {
        log.info("Obteniendo productos destacados");
        return productosRepository.findAll().stream()
                .filter(p -> p.getRating().getRate() >= 4.5)
                .sorted((p1, p2) -> Double.compare(
                        p2.getRating().getRate(),
                        p1.getRating().getRate()
                ))
                .limit(8)
                .collect(Collectors.toList());
    }

    public List<String> getAllCategories() {
        log.info("Obteniendo todas las categorías");
        return productosRepository.findAll().stream()
                .map(ProductosModel::getCategory)
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

  
    
    public boolean verifyStock(Long id, Integer quantity) {
        log.info("Verificando stock para producto ID: {}, cantidad: {}", id, quantity);
        Optional<ProductosModel> productOpt = productosRepository.findById(id);
        if (productOpt.isEmpty()) {
            return false;
        }
        return productOpt.get().getStock() >= quantity;
    }

    @Transactional
    public void reduceStock(Long id, Integer quantity) {
        log.info("Reduciendo stock del producto ID: {}, cantidad: {}", id, quantity);
        ProductosModel product = productosRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        
        if (product.getStock() < quantity) {
            throw new RuntimeException("Stock insuficiente");
        }
        
        product.setStock(product.getStock() - quantity);
        productosRepository.save(product);
        log.info("Stock reducido exitosamente. Nuevo stock: {}", product.getStock());
    }

    @Transactional
    public void restoreStock(Long id, Integer quantity) {
        log.info("Restaurando stock del producto ID: {}, cantidad: {}", id, quantity);
        ProductosModel product = productosRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        
        product.setStock(product.getStock() + quantity);
        productosRepository.save(product);
        log.info("Stock restaurado exitosamente. Nuevo stock: {}", product.getStock());
    }
}