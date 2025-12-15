package com.example.Admin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductoDTO {
        private Long id;
    private String title;
    private Double price;
    private String description;
    private String category;
    private String image;
    private Integer stock;
    private RatingDTO rating;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RatingDTO {
        private Double rate;
        private Integer count;
    }


}
