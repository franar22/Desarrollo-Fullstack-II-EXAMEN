package com.example.Admin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {
     private Long totalProducts;
    private Long totalUsers;
    private Long totalOrders;
    private Double totalRevenue;
    private Long adminCount;
    private Long vendedorCount;
    private Long userCount;
}
