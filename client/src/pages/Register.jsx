import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    setGlobalError("");
  };

  const validateForm = () => {
    let localErrors = {};
    if (!formData.name.trim()) localErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      localErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      localErrors.email = "Please enter a valid email address.";
    }
    if (formData.password.length < 6)
      localErrors.password = "Password must be at least 6 characters.";
    if (formData.password !== formData.confirmPassword)
      localErrors.confirmPassword = "Passwords do not match.";

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  // TODO 11: Connect React Forms to Backend APIs
  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalError("");
    setSuccess(false);

    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "An error occurred during registration.",
        );
      }

      setSuccess(true);
      setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setGlobalError(error.message); // Communicate backend validation errors clearly
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 pt-16">
      <div className="max-w-md w-full bg-white border border-gray-200 p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Create an Account
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Join CampusConnect to manage your academic progress
        </p>

        {globalError && (
          <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-lg font-medium">
             {globalError}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 text-sm rounded-r-lg font-medium">
             Registration successful! Redirecting to login...
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-[-12px] mb-3 font-medium">
               {errors.name}
            </p>
          )}

          <InputField
            label="Email Address"
            type="text"
            name="email"
            placeholder="student@campus.edu"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-[-12px] mb-3 font-medium">
              {errors.email}
            </p>
          )}

          <InputField
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="text-xs text-red-500 mt-[-12px] mb-3 font-medium">
               {errors.password}
            </p>
          )}

          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500 mt-[-12px] mb-3 font-medium">
               {errors.confirmPassword}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-2"
            disabled={isLoading}
          >
            {isLoading ? "Creating Account..." : "Register Account"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
