import React from 'react';
import ExpenseCard from './ExpenseCard';
import { Expense } from '../types';


export default function ExpenseList({ expenses }: { expenses: Expense[] }) {
  return (
    <div className="space-y-2">
      {expenses.map(expense => (
        <ExpenseCard key={expense.id} expense={expense} />
      ))}
    </div>
  );
}
