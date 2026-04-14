package com.jagannathsaha.nexpenza.dto;

import com.jagannathsaha.nexpenza.model.Category;
import java.time.LocalDateTime;

public class ExpenseResponseDTO {
    Long id;
    String title;
    Double amount;
    Category category;
    LocalDateTime createdAt;
    LocalDateTime updatedAt;

    public ExpenseResponseDTO(Long id, String title, Double amount, Category category,
                              LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.amount = amount;
        this.category = category;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public ExpenseResponseDTO() {
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public Double getAmount() {
        return amount;
    }

    public Category getCategory() {
        return category;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}