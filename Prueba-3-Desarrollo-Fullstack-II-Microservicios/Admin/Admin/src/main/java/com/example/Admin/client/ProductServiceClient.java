package com.example.Admin.client;

import com.example.Admin.dto.ProductoDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Component
public class ProductServiceClient {

    private final WebClient webClient;

    @Value("${product.service.url:http://localhost:8082}")
    private String productServiceUrl;

    public ProductServiceClient() {
        this.webClient = WebClient.create();
    }

    public Flux<ProductoDTO> getAllProducts() {
        return webClient
                .get()
                .uri(productServiceUrl + "/api/v1/products")
                .retrieve()
                .bodyToFlux(ProductoDTO.class);
    }

    public Mono<ProductoDTO> getProductById(Long id) {
        return webClient
                .get()
                .uri(productServiceUrl + "/api/v1/products/" + id)
                .retrieve()
                .bodyToMono(ProductoDTO.class);
    }

    public Mono<ProductoDTO> createProduct(ProductoDTO producto) {
        return webClient
                .post()
                .uri(productServiceUrl + "/api/v1/products")
                .bodyValue(producto)
                .retrieve()
                .bodyToMono(ProductoDTO.class);
    }

    public Mono<ProductoDTO> updateProduct(Long id, ProductoDTO producto) {
        return webClient
                .put()
                .uri(productServiceUrl + "/api/v1/products/" + id)
                .bodyValue(producto)
                .retrieve()
                .bodyToMono(ProductoDTO.class);
    }

    public Mono<Void> deleteProduct(Long id) {
        return webClient
                .delete()
                .uri(productServiceUrl + "/api/v1/products/" + id)
                .retrieve()
                .bodyToMono(Void.class);
    }
}