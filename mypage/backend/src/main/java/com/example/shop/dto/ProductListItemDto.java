package com.example.shop.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProductListItemDto {
    private Long id;
    private String name;
    private BigDecimal price;
    private String type;
    private String thumbnail;
    private LocalDateTime createdAt;

    // Constructors
    public ProductListItemDto() {}

    public ProductListItemDto(Long id, String name, BigDecimal price, String type, String thumbnail, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.type = type;
        this.thumbnail = thumbnail;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getThumbnail() {
        return thumbnail;
    }

    public void setThumbnail(String thumbnail) {
        this.thumbnail = thumbnail;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
