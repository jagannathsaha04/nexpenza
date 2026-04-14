package com.jagannathsaha.nexpenza.service;

import com.jagannathsaha.nexpenza.dto.ExpenseResponseDTO;
import com.jagannathsaha.nexpenza.model.Category;
import com.jagannathsaha.nexpenza.model.Expense;
import com.jagannathsaha.nexpenza.model.User;
import com.jagannathsaha.nexpenza.repository.ExpenseRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import static com.jagannathsaha.nexpenza.specification.ExpenseSpecification.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public Page<ExpenseResponseDTO> getAllExpenses(
            User user,
            Category category,
            Double minAmount,
            Double maxAmount,
            String startDate,
            String endDate,
            Pageable pageable) {

        LocalDateTime start = null;
        LocalDateTime end = null;

        if (startDate != null && endDate != null) {
            start = LocalDate.parse(startDate).atStartOfDay();
            end = LocalDate.parse(endDate).atTime(23, 59, 59);
        }

        Specification<Expense> spec = Specification
                .where(hasUser(user)) // 🔥 IMPORTANT
                .and(hasCategory(category))
                .and(amountBetween(minAmount, maxAmount))
                .and(dateBetween(start, end));

        Page<Expense> expensePage = expenseRepository.findAll(spec, pageable);

        return expensePage.map(expense -> new ExpenseResponseDTO(
                expense.getId(),
                expense.getTitle(),
                expense.getAmount(),
                expense.getCategory(),
                expense.getCreatedAt(),
                expense.getUpdatedAt()
                )
        );
    }

    public Expense addExpense(Expense expense){
        return expenseRepository.save(expense);
    }

    public Expense getExpense(Long id) {
        return expenseRepository.findById(id).orElse(null);
    }

    public Expense updateExpense(Long id, Expense newExpense) {

        Optional<Expense> optionalExpense = expenseRepository.findById(id);

        if (optionalExpense.isEmpty()) {
            return null;
        }

        Expense existingExpense = optionalExpense.get();

        existingExpense.setTitle(newExpense.getTitle());
        existingExpense.setAmount(newExpense.getAmount());
        existingExpense.setUpdatedAt(java.time.LocalDateTime.now());

        return expenseRepository.save(existingExpense);
    }

    public boolean deleteExpense(Long id) {

        Optional<Expense> optionalExpense = expenseRepository.findById(id);

        if (optionalExpense.isEmpty()) {
            return false;
        }

        expenseRepository.deleteById(id);
        return true;
    }
}