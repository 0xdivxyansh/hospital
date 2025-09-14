import React, { useState, useEffect } from "react";

export default function PatientRegistration({ onRegister }) {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    age: "",
    address: "",
    mobile: "",
    email: "",
    priority: "Emergency",
    problemDescription: "",
  });

  const [formValid, setFormValid] = useState(false);

  useEffect(() => {
    const { name, dob, age, mobile, email, problemDescription } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[0-9]{10}$/;
    const isValid =
      name.trim().length >= 3 &&
      dob &&
      age > 0 &&
      mobileRegex.test(mobile) &&
      emailRegex.test(email) &&
      problemDescription.trim().length >= 3;
    setFormValid(isValid);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "dob") {
      const birthDate = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setFormData((prev) => ({
        ...prev,
        dob: value,
        age: age > 0 ? age.toString() : "",
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formValid) return;
    const patientId = Date.now().toString();
    const arrivalTime = new Date().toLocaleString();
    onRegister({
      patientId,
      arrivalTime,
      emergencyStatus: formData.priority === "Emergency" ? "Yes" : "No",
      priorityLevel: formData.priority,
      problemDescription: formData.problemDescription.trim(),
      name: formData.name.trim(),
      dob: formData.dob,
      age: formData.age,
      address: formData.address.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      status: "waiting",
    });
    setFormData({
      name: "",
      dob: "",
      age: "",
      address: "",
      mobile: "",
      email: "",
      priority: "Emergency",
      problemDescription: "",
    });
  };

  return (
    <form
      className="p-4 bg-white rounded shadow-sm"
      onSubmit={handleSubmit}
      style={{ maxWidth: 600, margin: "auto" }}
      noValidate
    >
      <h4 className="mb-4 fw-bold text-primary">Patient Registration</h4>

      {/* Personal Information Section */}
      <fieldset className="mb-4">
        <legend className="fw-semibold mb-3">Personal Information</legend>

        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">
            Full Name <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-control ${
              formData.name && formData.name.trim().length < 3 ? "is-invalid" : ""
            }`}
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
            minLength={3}
          />
          <div className="invalid-feedback">Please enter at least 3 characters.</div>
        </div>

        <div className="d-flex gap-3 mb-3">
          <div className="flex-fill">
            <label htmlFor="dob" className="form-label fw-semibold">
              Date of Birth <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              id="dob"
              name="dob"
              className={`form-control ${!formData.dob ? "is-invalid" : ""}`}
              value={formData.dob}
              onChange={handleChange}
              required
            />
            <div className="invalid-feedback">Please provide your date of birth.</div>
          </div>

          <div className="flex-fill">
            <label htmlFor="age" className="form-label fw-semibold">
              Age
            </label>
            <input
              type="text"
              id="age"
              name="age"
              className="form-control"
              value={formData.age}
              readOnly
              placeholder="Calculated automatically"
            />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="address" className="form-label fw-semibold">
            Address
          </label>
          <textarea
            id="address"
            name="address"
            className="form-control"
            value={formData.address}
            onChange={handleChange}
            rows={3}
            placeholder="Optional"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="mobile" className="form-label fw-semibold">
            Mobile Number <span className="text-danger">*</span>
          </label>
          <input
            type="tel"
            id="mobile"
            name="mobile"
            className={`form-control ${
              formData.mobile && !/^\d{10}$/.test(formData.mobile.trim())
                ? "is-invalid"
                : ""
            }`}
            value={formData.mobile}
            placeholder="10-digit mobile number"
            onChange={handleChange}
            required
            maxLength={10}
          />
          <div className="invalid-feedback">Please enter a valid 10-digit mobile number.</div>
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">
            Email ID <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-control ${
              formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
                ? "is-invalid"
                : ""
            }`}
            value={formData.email}
            onChange={handleChange}
            placeholder="example@domain.com"
            required
          />
          <div className="invalid-feedback">Please enter a valid email address.</div>
        </div>
      </fieldset>

      {/* Priority Level Section */}
      <fieldset className="mb-4">
        <legend className="fw-semibold mb-3">Priority Level</legend>
        <select
          className="form-select"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option>Emergency</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </fieldset>

      {/* Problem Description */}
      <div className="mb-4">
        <label htmlFor="problemDescription" className="form-label fw-semibold">
          Problem Description <span className="text-danger">*</span>
        </label>
        <textarea
          id="problemDescription"
          name="problemDescription"
          rows={3}
          className={`form-control ${
            formData.problemDescription && formData.problemDescription.trim().length < 3 ? "is-invalid" : ""
          }`}
          placeholder="Briefly describe your health problem"
          value={formData.problemDescription}
          onChange={handleChange}
          required
          minLength={3}
        />
        <div className="invalid-feedback">
          Please provide at least 3 characters in description.
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary w-100 fw-semibold"
        disabled={
          !formData.name.trim() ||
          !formData.dob ||
          !formData.mobile.trim() ||
          !formData.email.trim() ||
          !formData.problemDescription.trim() ||
          formData.problemDescription.trim().length < 3 ||
          !/^\d{10}$/.test(formData.mobile.trim()) ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        }
      >
        Register
      </button>
    </form>
  );
}
