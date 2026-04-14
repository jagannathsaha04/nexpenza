package com.jagannathsaha.nexpenza.dto;

import com.jagannathsaha.nexpenza.model.Category;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class ExpenseRequestDTO {

    @NotBlank
    private String title;

    @Positive
    private Double amount;

    @NotNull
    private Category category;

    public ExpenseRequestDTO() {}

    public ExpenseRequestDTO(String title, Double amount, Category category) {
        this.title = title;
        this.amount = amount;
        this.category = category;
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
}