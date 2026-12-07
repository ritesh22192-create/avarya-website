"use client";

import { useState } from "react";

export default function EMICalculator() {
  const [loan, setLoan] = useState(500000);
  const [rate, setRate] = useState(10);
  const [months, setMonths] = useState(60);

  const r = rate / 12 / 100;

  const emi =
    (loan * r * Math.pow(1 + r, months)) /
    (Math.pow(1 + r, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - loan;

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-4xl text-center text-yellow-400 font-bold mb-12">
        EMI Calculator
      </h2>

      <div className="bg-slate-900 rounded-2xl p-8">
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="number"
            value={loan}
            onChange={(e) => setLoan(Number(e.target.value))}
            className="bg-slate-800 p-4 rounded-lg"
            placeholder="Loan Amount"
          />

          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="bg-slate-800 p-4 rounded-lg"
            placeholder="Interest Rate"
          />

          <input
            type="number"
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="bg-slate-800 p-4 rounded-lg"
            placeholder="Months"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
          <div className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-yellow-400 font-bold">Monthly EMI</h3>
            <p className="text-3xl mt-3">
              ₹ {Math.round(emi).toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-yellow-400 font-bold">Total Interest</h3>
            <p className="text-3xl mt-3">
              ₹ {Math.round(totalInterest).toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-yellow-400 font-bold">Total Payment</h3>
            <p className="text-3xl mt-3">
              ₹ {Math.round(totalPayment).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}