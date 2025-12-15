package com.example.Acciones.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SalesReportDTO {
    private Long totalOrders;
    private Double totalRevenue;
    private Long completedOrders;
    private Long pendingOrders;
    private Long cancelledOrders;

}
