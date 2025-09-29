import React, { useState } from "react";
import { Calculator, Users, Calendar, Percent } from "lucide-react";

export default function MyCalculator() {
  const [employees, setEmployees] = useState("0");
  const [months, setMonths] = useState("0");
  const [baseCostPerEmployee, setBaseCostPerEmployee] = useState("0");

  
  const [calculated, setCalculated] = useState(false);

  // Constants
  const taxRate = 0.18; 
  const profitMargin = 0.3; 

  
  const emp = parseInt(employees) || 0;
  const dur = parseInt(months) || 0;
  const cost = parseInt(baseCostPerEmployee) || 0;

  // Calculations
  const baseCost = emp * cost * dur;
  const taxAmount = baseCost * taxRate;
  const subtotal = baseCost + taxAmount;
  const profitAmount = subtotal * profitMargin;
  const totalQuotation = subtotal + profitAmount;

  const handleCalculate = () => {
    setCalculated(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E6FFFA] to-[#F0FFF4] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#35D7AE] p-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Calculator className="w-8 h-8" />
              <h1 className="text-3xl font-bold">My Project Calculator</h1>
            </div>
            <p className="text-white/80">
              Enter values and click calculate to get cost breakdown
            </p>
          </div>

          {/* Input Section */}
          <div className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Number of Employees */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-gray-700 font-semibold">
                  <Users className="w-5 h-5 text-[#35D7AE]" />
                  Number of Employees
                </label>
                <input
                  type="number"
                  value={employees}
                  onChange={(e) => setEmployees(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#35D7AE] focus:outline-none text-lg"
                />
                <p className="text-sm text-gray-500">
                  Add total employees required for this project
                </p>
              </div>

              {/* Project Duration */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-gray-700 font-semibold">
                  <Calendar className="w-5 h-5 text-[#35D7AE]" />
                  Project Duration (Months)
                </label>
                <input
                  type="number"
                  value={months}
                  onChange={(e) => setMonths(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#35D7AE] focus:outline-none text-lg"
                />
                <p className="text-sm text-gray-500">
                  Enter project length in months
                </p>
              </div>

              {/* Base Cost per Employee */}
              <div className="space-y-3 md:col-span-2">
                <label className="flex items-center gap-2 text-gray-700 font-semibold">
                  <Calculator className="w-5 h-5 text-[#35D7AE]" />
                  Base Cost per Employee (₹)
                </label>
                <input
                  type="number"
                  value={baseCostPerEmployee}
                  onChange={(e) => setBaseCostPerEmployee(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#35D7AE] focus:outline-none text-lg"
                />
                <p className="text-sm text-gray-500">
                  Please provide the monthly base cost for each employee
                </p>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="flex justify-center mt-6">
              <button
                onClick={handleCalculate}
                className="px-6 py-3 bg-[#35D7AE] text-white font-bold rounded-lg shadow-md hover:scale-105 transition"
              >
                Calculate
              </button>
            </div>

           
            {calculated && (
              <>
                {/* Breakdown Section */}
                <div className="mt-8 bg-gray-50 rounded-xl p-6 space-y-4">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Cost Breakdown
                  </h2>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-700">Base Cost</span>
                      <span className="font-semibold text-gray-900">
                        ₹{baseCost.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-700">Tax (18% GST)</span>
                      <span className="font-semibold text-gray-900">
                        ₹{taxAmount.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-700">Subtotal</span>
                      <span className="font-semibold text-gray-900">
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-700 flex items-center gap-2">
                        Company Profit (30%)
                      </span>
                      <span className="font-semibold text-[#35D7AE]">
                        ₹{profitAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Total Section */}
                <div className="mt-6 bg-[#35D7AE] rounded-xl p-6 text-white">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-white/80 text-sm mb-1">
                        Total Quotation Amount
                      </p>
                      <p className="text-4xl font-bold">
                        ₹{totalQuotation.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <Calculator className="w-12 h-12 text-white/80" />
                  </div>
                </div>
              </>
            )}

            {/* Summary Cards */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Employees */}
              <div className="bg-[#35D7AE] rounded-lg p-4 text-center text-white">
                <p className="text-sm font-semibold mb-1">Employees</p>
                <p className="text-2xl font-bold">{emp}</p>
              </div>

              {/* Duration */}
              <div className="bg-[#35D7AE] rounded-lg p-4 text-center text-white">
                <p className="text-sm font-semibold mb-1">Duration</p>
                <p className="text-2xl font-bold">{dur}M</p>
              </div>

              {/* Tax Rate */}
              <div className="bg-[#35D7AE] rounded-lg p-4 text-center text-white">
                <p className="text-sm font-semibold mb-1">Tax Rate</p>
                <p className="text-2xl font-bold">
                  {(taxRate * 100).toFixed(0)}%
                </p>
              </div>

              {/* Profit */}
              <div className="bg-[#35D7AE] rounded-lg p-4 text-center text-white">
                <p className="text-sm font-semibold mb-1">Profit</p>
                <p className="text-2xl font-bold">
                  {(profitMargin * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
