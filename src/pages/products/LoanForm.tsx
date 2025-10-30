import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePageTracking } from "../../analytics/usePageTracking";
import { useFormAnalytics } from "../../analytics/useFormAnalytics";

const LoanForm: React.FC = () => {
  const { loanType } = useParams();
  const navigate = useNavigate();

  usePageTracking("Application Form");
  useFormAnalytics("Application Form");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
    tenure: "",
    income: "",
    employment: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you can add analytics or API submission logic
    // navigate("/analytics-dashboard");
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow-sm border-0 mx-auto" style={{ maxWidth: "700px" }}>
        <div className="card-body p-4">
          <h3 className="card-title text-center mb-4 text-primary">
            {loanType} Application Form
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Loan Amount */}
            <div className="mb-3">
              <label className="form-label">Loan Amount (₹)</label>
              <input
                type="number"
                name="amount"
                className="form-control"
                placeholder="Enter amount you wish to borrow"
                value={form.amount}
                onChange={handleChange}
                required
              />
            </div>

            {/* Tenure */}
            <div className="mb-3">
              <label className="form-label">Loan Tenure (in years)</label>
              <select
                name="tenure"
                className="form-select"
                value={form.tenure}
                onChange={handleChange}
                required
              >
                <option value="">Select tenure</option>
                <option value="1">1 Year</option>
                <option value="3">3 Years</option>
                <option value="5">5 Years</option>
                <option value="10">10 Years</option>
                <option value="15">15 Years</option>
                <option value="20">20 Years</option>
              </select>
            </div>

            {/* Employment Type */}
            <div className="mb-3">
              <label className="form-label">Employment Type</label>
              <select
                name="employment"
                className="form-select"
                value={form.employment}
                onChange={handleChange}
                required
              >
                <option value="">Select employment type</option>
                <option value="Salaried">Salaried</option>
                <option value="Self-employed">Self-employed</option>
                <option value="Student">Student</option>
                <option value="Retired">Retired</option>
              </select>
            </div>

            {/* Monthly Income */}
            <div className="mb-3">
              <label className="form-label">Monthly Income (₹)</label>
              <input
                type="number"
                name="income"
                className="form-control"
                placeholder="Enter your monthly income"
                value={form.income}
                onChange={handleChange}
                required
              />
            </div>

            {/* Address */}
            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                name="address"
                className="form-control"
                rows={3}
                placeholder="Enter your current address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button type="submit" className="btn btn-primary px-4">
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoanForm;
