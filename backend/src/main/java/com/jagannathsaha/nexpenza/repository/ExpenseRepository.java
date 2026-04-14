package com.jagannathsaha.nexpenza.repository;

import com.jagannathsaha.nexpenza.model.Category;
import com.jagannathsaha.nexpenza.model.Expense;
import com.jagannathsaha.nexpenza.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long>, JpaSpecificationExecutor<Expense> {
    Page<Expense> findByCategory(Category category, Pageable pageable);
    Page<Expense> findByAmountBetween(Double min, Double max, Pageable pageable);
    Page<Expense> findByUser(User user, Pageable pageable);
}
