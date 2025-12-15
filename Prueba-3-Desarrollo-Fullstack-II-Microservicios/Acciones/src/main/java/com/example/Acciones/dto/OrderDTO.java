package com.example.Acciones.dto;
import lombok.AllArgsConstructor;  
import lombok.Builder;          
import lombok.Data;                 
import lombok.NoArgsConstructor;
import java.util.List;              
import java.time.LocalDateTime;         


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderDTO {
    private Long id;
    private String username;
    private List<OrderItemDetailDTO> items;
    private Double total;
    private String status; 
    private LocalDateTime createdAt;
}