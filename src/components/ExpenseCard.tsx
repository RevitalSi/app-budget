// ExpenseForm component: adds or edits a single expense.
// Includes inputs for: name (text), amount (number), and date (date picker).
// Each input should be right-aligned for Hebrew, with placeholder text.
// A confirm button and cancel button are displayed inline.
// This is layout only – no logic yet.


import React from 'react';
import { Expense } from '../types';

export default function ExpenseCard({ expense }: { expense: Expense }) {
  return (
    <div className="border p-2 rounded-lg shadow flex flex-col">
      <span className="font-semibold">{expense.description}</span>
      <span className="text-teal-600">₪{expense.amount}</span>
      <span className="text-gray-500 text-sm">{expense.date}</span>
    </div>
  );
}