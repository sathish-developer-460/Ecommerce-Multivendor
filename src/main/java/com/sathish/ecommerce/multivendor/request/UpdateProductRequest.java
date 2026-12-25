package com.sathish.ecommerce.multivendor.request;

import java.util.List;

import lombok.Data;

@Data
public class UpdateProductRequest {
    private String title;
    private String description;
    private Integer mrpPrice;
    private Integer sellingPrice;
    private Integer quantity;
    private String color;
    private List<String> images;
    private String sizes;
}