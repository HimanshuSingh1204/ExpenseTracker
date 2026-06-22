package com.example.demo.Services;

import com.example.demo.Entity.Expense;
import com.example.demo.Repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpenseServices {

    private final ExpenseRepository expenseRepository;

    public ExpenseServices(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    // Create Expense
    public Expense addExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    // Get All Expenses
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    // Get Expense By Id
    public Expense getExpenseById(Integer id) {
        return expenseRepository.findById(id).orElse(null);
    }

    // Update Expense
    public Expense updateExpense(Integer id, Expense expense) {
        Expense existingExpense = expenseRepository.findById(id).orElse(null);

        if (existingExpense != null) {
            existingExpense.setTitle(expense.getTitle());
            existingExpense.setAmount(expense.getAmount());
            existingExpense.setCategory(expense.getCategory());
            existingExpense.setExp_date(expense.getExp_date());

            return expenseRepository.save(existingExpense);
        }

        return null;
    }

    // Delete Expense
    public void deleteExpense(Integer id) {
        expenseRepository.deleteById(id);
    }
}