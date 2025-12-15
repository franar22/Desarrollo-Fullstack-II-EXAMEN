package com.example.Acciones.client;

import com.example.Acciones.dto.ProductoDTO;
import com.example.Acciones.dto.UserInfoDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Component
@RequiredArgsConstructor
public class ProductServiceClient {

    private final WebClient.Builder webClientBuilder;

    @Value("${product.service.url:http://localhost:8082}")
    private String productServiceUrl;

    public Mono<ProductoDTO> getProductById(Long id) {
        return webClientBuilder.build()
                .get()
                .uri(productServiceUrl + "/api/v1/products/" + id)
                .retrieve()
                .bodyToMono(ProductoDTO.class);
    }

    public Mono<Boolean> verifyStock(Long productId, Integer quantity) {
        return webClientBuilder.build()
                .post()
                .uri(productServiceUrl + "/api/v1/products/" + productId + "/verify-stock?quantity=" + quantity)
                .retrieve()
                .bodyToMono(Boolean.class);
    }

    public Mono<Void> reduceStock(Long productId, Integer quantity) {
        return webClientBuilder.build()
                .post()
                .uri(productServiceUrl + "/api/v1/products/" + productId + "/reduce-stock?quantity=" + quantity)
                .retrieve()
                .bodyToMono(Void.class);
    }

    public Mono<Void> restoreStock(Long productId, Integer quantity) {
        return webClientBuilder.build()
                .post()
                .uri(productServiceUrl + "/api/v1/products/" + productId + "/restore-stock?quantity=" + quantity)
                .retrieve()
                .bodyToMono(Void.class);
    }
}


