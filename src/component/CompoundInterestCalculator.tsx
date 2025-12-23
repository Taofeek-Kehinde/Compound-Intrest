import React, { useState, useEffect } from 'react';
import './CompoundInterestCalculator.css';

interface FormData {
  principal: number;
  annualInterestRate: number;
  timePeriod: number;
  compoundingFrequency: number;
}

interface CalculationResult {
  totalAmount: number;
  totalInterest: number;
  yearlyBreakdown: YearlyData[];
}

interface YearlyData {
  year: number;
  principal: number;
  interest: number;
  total: number;
}

const CompoundInterestCalculator: React.FC = () => {
  // Form state
  const [formData, setFormData] = useState<FormData>({
    principal: 1000,
    annualInterestRate: 5,
    timePeriod: 10,
    compoundingFrequency: 12, // monthly by default
  });

  // Results state
  const [results, setResults] = useState<CalculationResult>({
    totalAmount: 0,
    totalInterest: 0,
    yearlyBreakdown: [],
  });

  // Compounding frequency options
  const frequencyOptions = [
    { value: 1, label: 'Annually' },
    { value: 2, label: 'Semi-Annually' },
    { value: 4, label: 'Quarterly' },
    { value: 12, label: 'Monthly' },
    { value: 52, label: 'Weekly' },
    { value: 365, label: 'Daily' },
  ];

  // Calculate compound interest
  const calculateCompoundInterest = (data: FormData): CalculationResult => {
    const { principal, annualInterestRate, timePeriod, compoundingFrequency } = data;
    
    // Convert percentage to decimal
    const rate = annualInterestRate / 100;
    
    // Calculate final amount using compound interest formula
    const totalAmount = principal * Math.pow(1 + rate / compoundingFrequency, compoundingFrequency * timePeriod);
    
    // Calculate total interest
    const totalInterest = totalAmount - principal;
    
    // Generate yearly breakdown
    const yearlyBreakdown: YearlyData[] = [];
    let runningTotal = principal;
    
    for (let year = 1; year <= timePeriod; year++) {
      const yearlyAmount = principal * Math.pow(1 + rate / compoundingFrequency, compoundingFrequency * year);
      const yearlyInterest = yearlyAmount - runningTotal;
      
      yearlyBreakdown.push({
        year,
        principal: runningTotal,
        interest: yearlyInterest,
        total: yearlyAmount,
      });
      
      runningTotal = yearlyAmount;
    }
    
    return {
      totalAmount,
      totalInterest,
      yearlyBreakdown,
    };
  };

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'compoundingFrequency' ? parseInt(value) : parseFloat(value),
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const calculatedResults = calculateCompoundInterest(formData);
    setResults(calculatedResults);
  };

  // Calculate on initial load and when form data changes
  useEffect(() => {
    const calculatedResults = calculateCompoundInterest(formData);
    setResults(calculatedResults);
  }, [formData]);

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  // Format percentage
  const formatPercentage = (value: number): string => {
    return `${value.toFixed(2)}%`;
  };

  return (
    <div className="calculator-container">
      <h1>Compound Interest Calculator</h1>
      <p className="subtitle">
        Calculate how much your investment can grow with compound interest
      </p>

      <div className="calculator-grid">
        <div className="input-section">
          <form onSubmit={handleSubmit} className="calculator-form">
            <div className="form-group">
              <label htmlFor="principal">
                Principal Amount ($)
              </label>
              <div className="input-with-slider">
                <input
                  type="range"
                  id="principal-slider"
                  name="principal"
                  min="100"
                  max="1000000"
                  step="100"
                  value={formData.principal}
                  onChange={handleInputChange}
                />
                <input
                  type="number"
                  id="principal"
                  name="principal"
                  value={formData.principal}
                  onChange={handleInputChange}
                  min="0"
                  step="100"
                  required
                />
              </div>
              <div className="input-value">
                {formatCurrency(formData.principal)}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="annualInterestRate">
                Annual Interest Rate (%)
              </label>
              <div className="input-with-slider">
                <input
                  type="range"
                  id="interest-slider"
                  name="annualInterestRate"
                  min="0.1"
                  max="30"
                  step="0.1"
                  value={formData.annualInterestRate}
                  onChange={handleInputChange}
                />
                <input
                  type="number"
                  id="annualInterestRate"
                  name="annualInterestRate"
                  value={formData.annualInterestRate}
                  onChange={handleInputChange}
                  min="0.1"
                  max="100"
                  step="0.1"
                  required
                />
              </div>
              <div className="input-value">
                {formatPercentage(formData.annualInterestRate)}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="timePeriod">
                Time Period (Years)
              </label>
              <div className="input-with-slider">
                <input
                  type="range"
                  id="time-slider"
                  name="timePeriod"
                  min="1"
                  max="50"
                  step="1"
                  value={formData.timePeriod}
                  onChange={handleInputChange}
                />
                <input
                  type="number"
                  id="timePeriod"
                  name="timePeriod"
                  value={formData.timePeriod}
                  onChange={handleInputChange}
                  min="1"
                  max="100"
                  step="1"
                  required
                />
              </div>
              <div className="input-value">
                {formData.timePeriod} {formData.timePeriod === 1 ? 'year' : 'years'}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="compoundingFrequency">
                Compounding Frequency
              </label>
              <select
                id="compoundingFrequency"
                name="compoundingFrequency"
                value={formData.compoundingFrequency}
                onChange={handleInputChange}
              >
                {frequencyOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="calculate-button">
              Calculate
            </button>
          </form>
        </div>

        <div className="results-section">
          <div className="results-card">
            <h2>Results</h2>
            
            <div className="results-grid">
              <div className="result-item">
                <div className="result-label">Initial Investment</div>
                <div className="result-value primary">
                  {formatCurrency(formData.principal)}
                </div>
              </div>
              
              <div className="result-item">
                <div className="result-label">Total Interest Earned</div>
                <div className="result-value success">
                  {formatCurrency(results.totalInterest)}
                </div>
              </div>
              
              <div className="result-item">
                <div className="result-label">Total Amount</div>
                <div className="result-value total">
                  {formatCurrency(results.totalAmount)}
                </div>
              </div>
              
              <div className="result-item">
                <div className="result-label">Annual Rate</div>
                <div className="result-value">
                  {formatPercentage(formData.annualInterestRate)}
                </div>
              </div>
              
              <div className="result-item">
                <div className="result-label">Time Period</div>
                <div className="result-value">
                  {formData.timePeriod} years
                </div>
              </div>
              
              <div className="result-item">
                <div className="result-label">Compounding</div>
                <div className="result-value">
                  {frequencyOptions.find(f => f.value === formData.compoundingFrequency)?.label}
                </div>
              </div>
            </div>

            <div className="growth-info">
              <div className="growth-item">
                <span>Your money grows by</span>
                <strong>{formatPercentage((results.totalInterest / formData.principal) * 100)}</strong>
              </div>
            </div>
          </div>

          {results.yearlyBreakdown.length > 0 && (
            <div className="breakdown-section">
              <h3>Yearly Breakdown</h3>
              <div className="breakdown-table-container">
                <table className="breakdown-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Principal</th>
                      <th>Interest</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.yearlyBreakdown.map((yearData) => (
                      <tr key={yearData.year}>
                        <td>{yearData.year}</td>
                        <td>{formatCurrency(yearData.principal)}</td>
                        <td>{formatCurrency(yearData.interest)}</td>
                        <td>{formatCurrency(yearData.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="formula-section">
        <h3>Compound Interest Formula</h3>
        <div className="formula">
          A = P × (1 + r/n)<sup>n×t</sup>
        </div>
        <div className="formula-explanation">
          <p>Where:</p>
          <ul>
            <li><strong>A</strong> = Final amount (Principal + Interest)</li>
            <li><strong>P</strong> = Principal amount (${formData.principal})</li>
            <li><strong>r</strong> = Annual interest rate ({formData.annualInterestRate}% = {formData.annualInterestRate / 100})</li>
            <li><strong>n</strong> = Compounding frequency ({formData.compoundingFrequency} times per year)</li>
            <li><strong>t</strong> = Time period ({formData.timePeriod} years)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CompoundInterestCalculator;