package com.example.Acciones.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor

public class OrderItemDetailDTO {
    private Long id;
    private Long productId;
    private String productTitle;
    private Double price;
    private Integer quantity;
    private Double subtotal;


}
