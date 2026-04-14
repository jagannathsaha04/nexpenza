package com.jagannathsaha.nexpenza.specification;

import com.jagannathsaha.nexpenza.model.Category;
import com.jagannathsaha.nexpenza.model.Expense;
import com.jagannathsaha.nexpenza.model.User;
import org.springframework.data.jpa.domain.Specification;

public class ExpenseSpecification {

    public static Specification<Expense> hasCategory(Category category) {
        return (root, query, cb) -> {
            if (category == null) return cb.conjunction(); // <-- FIX
            return cb.equal(root.get("category"), category);
        };
    }

    public static Specification<Expense> amountBetween(Double min, Double max) {
        return (root, query, cb) -> {
            if (min == null || max == null) return cb.conjunction(); // <-- FIX
            return cb.between(root.get("amount"), min, max);
        };
    }

    public static Specification<Expense> dateBetween(
            java.time.LocalDateTime start,
            java.time.LocalDateTime end) {

        return (root, query, cb) -> {
            if (start == null || end == null) return cb.conjunction();
            return cb.between(root.get("createdAt"), start, end);
        };
    }

    public static Specification<Expense> hasUser(User user) {
        return (root, query, cb) -> {
            if (user == null) return cb.conjunction();
            return cb.equal(root.get("user"), user);
        };
    }
}