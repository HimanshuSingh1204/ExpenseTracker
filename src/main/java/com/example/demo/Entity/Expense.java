package com.example.demo.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "expenses")
public class Expense {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	int id;
	
	@Column(name = "title")
	String title;
	
	
	@Column(name = "amount")
	Double amount;
	
	@Column(name = "category")
	String category;
	
	
	@Column(name = "exp_date")
	int exp_date ;
	
	@Column(name = "description")
	String discri;

	public Expense() {
		super();
	}

	public Expense(String title, Double amount, String category, int exp_date, String discri) {
		super();
		this.title = title;
		this.amount = amount;
		this.category = category;
		this.exp_date = exp_date;
		this.discri = discri;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public Double getAmount() {
		return amount;
	}

	public void setAmount(Double amount) {
		this.amount = amount;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public int getExp_date() {
		return exp_date;
	}

	public void setExp_date(int exp_date) {
		this.exp_date = exp_date;
	}

	public String getDiscri() {
		return discri;
	}

	public void setDiscri(String discri) {
		this.discri = discri;
	}
	
	
	

}
