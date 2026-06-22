package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Entity.Expense;
@Repository
public interface ExpenseRepository extends JpaRepository<Expense , Integer> {
	


}
