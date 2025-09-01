import React, { useState } from 'react';
import { Expense } from '../types';

function createExpense(description: string, amount: number, date: string): Expense {
  return {
    id: Date.now().toString(),
    description: description.trim(),
    amount,
    date,
  };
}

function resetForm(
  setDescription: React.Dispatch<React.SetStateAction<string>>,
  setAmount: React.Dispatch<React.SetStateAction<number>>,
  setDate: React.Dispatch<React.SetStateAction<string>>,
  onCancel: () => void
) {
  setDescription('');
  setAmount(0);
  setDate('');
  onCancel();
}

function validateExpense(description: string, amount: number, date: string): string | null {
  if (!description.trim() || !amount || !date) {
    return 'נא למלא את כל השדות';
  }
  if (amount <= 0) {
    return 'הסכום חייב להיות גדול מאפס';
  }
  return null;
}

export default function ExpenseForm({
  onCancel,
  onSave,
}: {
  onCancel: () => void;
  onSave: (expense: Expense) => void;
}) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationError = validateExpense(description, amount, date);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onSave(createExpense(description, amount, date));
    resetForm(setDescription, setAmount, setDate, onCancel);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 bg-gray-50 rounded-xl shadow max-w-sm mx-auto"
      dir="rtl"
    >
      {error && (
        <div className="text-red-500 text-sm text-center">{error}</div>
      )}
      {/* Name Input */}
      <input
        type="text"
        placeholder="הוצאה חדשה"
        className="text-right p-2 border rounded focus:outline-none text-gray-900 placeholder-gray-400 placeholder:italic"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      {/* Amount Input */}
      <input
        type="number"
        placeholder="₪0.00"
        className="text-right p-2 border rounded focus:outline-none text-gray-900"
        value={amount}
        onChange={e => setAmount(Number(e.target.value))}
      />

      {/* Date Input with Icon */}
      <div className="relative flex flex-row-reverse items-center">
        <input
          type="date"
          className="text-right p-2 pl-10 border rounded focus:outline-none text-gray-900 placeholder-gray-400 w-full"
          style={{ direction: 'rtl' }}
          value={date}
          onChange={e => setDate(e.target.value)}
        />

      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-4">
        {/* Save Button */}
        <button
          type="submit"
          className="flex items-center gap-2 bg-teal-400 text-white px-4 py-2 rounded shadow hover:bg-teal-500"
        >
          {/* Checkmark Icon */}
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path
              d="M20 6L9 17l-5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          שמור
        </button>
        {/* Cancel Button */}
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
        >
          {/* X Icon */}
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          ביטול
        </button>
      </div>
    </form>
  );
}