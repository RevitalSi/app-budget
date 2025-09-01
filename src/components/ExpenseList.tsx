import React from 'react';

import ExpenseCard from "@/components/ExpenseCard";

export default function ExpenseList() {
  return (
    <div className="space-y-2">
      {/* Later we’ll map over real expenses */}
      <ExpenseCard />
      <ExpenseCard />
    </div>
  );
}
