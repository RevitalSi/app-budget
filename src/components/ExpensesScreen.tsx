"use client";

import React, { useState } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import { Expense } from '../types';

export default function ExpensesScreen() {
  const [showForm, setShowForm] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function handleAddExpense() {
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
  }

  function handleSave(expense: Expense) {
    setExpenses(prev => [...prev, expense]);
    setShowForm(false);
  }

  return (
    <div className="p-4 max-w-xl mx-auto space-y-4 relative min-h-screen">
      <h1 className="text-2xl font-bold text-center">My Expenses</h1>
      <ExpenseList expenses={expenses} />
      {showForm && (
        <ExpenseForm onCancel={handleCancel} onSave={handleSave} />
      )}

      {/* Floating Action Button */}
      {!showForm && (
        <button
          type="button"
          onClick={handleAddExpense}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-teal-400 text-white text-3xl rounded-full shadow-md flex items-center justify-center hover:bg-teal-500 transition-colors"
          aria-label="Add Expense"
        >
          +
        </button>
      )}
    </div>
  );
}
