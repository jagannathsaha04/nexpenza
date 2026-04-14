package com.jagannathsaha.nexpenza.controller;

import com.jagannathsaha.nexpenza.dto.ExpenseRequestDTO;
import com.jagannathsaha.nexpenza.dto.ExpenseResponseDTO;
import com.jagannathsaha.nexpenza.model.Category;
import com.jagannathsaha.nexpenza.model.Expense;
import com.jagannathsaha.nexpenza.model.User;
import com.jagannathsaha.nexpenza.repository.UserRepository;
import com.jagannathsaha.nexpenza.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
public class ExpenseController {

    private final ExpenseService expenseService;
    private final UserRepository userRepository;

    public ExpenseController(ExpenseService expenseService,
                             UserRepository userRepository) {
        this.expenseService = expenseService;
        this.userRepository = userRepository;
    }

    // 🔥 Get currently logged-in user
    private User getCurrentUser() {
        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ✅ GET all expenses (user-specific + filters)
    @GetMapping("/expenses")
    public Page<ExpenseResponseDTO> getAllExpenses(
            @RequestParam(required = false) Category category,
            @RequestParam(required = false) Double minAmount,
            @RequestParam(required = false) Double maxAmount,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            Pageable pageable) {

        User user = getCurrentUser(); // 🔥 IMPORTANT

        return expenseService.getAllExpenses(
                user, category, minAmount, maxAmount, startDate, endDate, pageable);
    }

    // ✅ CREATE expense (assign to user)
    @PostMapping("/expenses")
    public ResponseEntity<ExpenseResponseDTO> createExpense(
            @Valid @RequestBody ExpenseRequestDTO dto) {

        User user = getCurrentUser(); // 🔥 IMPORTANT
        System.out.println("[ExpenseController] Creating expense for user: " + user.getUsername());

        Expense expense = new Expense();

        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setCategory(dto.getCategory());

        expense.setCreatedAt(LocalDateTime.now());
        expense.setUpdatedAt(LocalDateTime.now());

        expense.setUser(user); // 🔥 CRITICAL

        Expense savedExpense = expenseService.addExpense(expense);
        System.out.println("[ExpenseController] Expense created with ID: " + savedExpense.getId());

        ExpenseResponseDTO response = new ExpenseResponseDTO(
                expense.getId(),
                expense.getTitle(),
                expense.getAmount(),
                expense.getCategory(),
                expense.getCreatedAt(),
                expense.getUpdatedAt()
        );

        return ResponseEntity.status(201).body(response);
    }

    // ✅ GET single expense
    @GetMapping("/expenses/{id}")
    public ResponseEntity<Expense> getExpense(@PathVariable Long id) {

        Expense expense = expenseService.getExpense(id);

        if (expense == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(expense);
    }

    // ✅ UPDATE expense
    @PutMapping("/expenses/{id}")
    public ResponseEntity<ExpenseResponseDTO> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody ExpenseRequestDTO dto) {

        Expense expense = new Expense();
        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setCategory(dto.getCategory());

        Expense updated = expenseService.updateExpense(id, expense);

        if (updated == null) {
            return ResponseEntity.notFound().build();
        }

        ExpenseResponseDTO response = new ExpenseResponseDTO(
                expense.getId(),
                expense.getTitle(),
                expense.getAmount(),
                expense.getCategory(),
                expense.getCreatedAt(),
                expense.getUpdatedAt()
        );

        return ResponseEntity.ok(response);
    }

    // ✅ DELETE expense
    @DeleteMapping("/expenses/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {

        boolean deleted = expenseService.deleteExpense(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}