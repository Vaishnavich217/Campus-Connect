import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Access local global auth updater states
import InputField from "../components/InputField";
import Button from "../components/Button";

const Login = () => {
  const navigate = useNavigate();
  const { loginContextUpdate } = useAuth(); // Global provider logic hook reference

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errorFeedback, setErrorFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorFeedback("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      setErrorFeedback(
        "Please type in both your email address and account password.",
      );
      return;
    }

    setIsLoading(true);
    setErrorFeedback("");

    try {
      // TODO 4: Send raw payload credentials securely to your API server block
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Authentication error encountered.");
      }

      /* ================================================================
         TODO 5: STORE AUTHENTICATION INFORMATION SECURELY
         ================================================================ */
      localStorage.setItem("cc_token", result.token); // Secure token string allocation
      localStorage.setItem("cc_user", JSON.stringify(result.user)); // Store metadata session keys

      // Update global context states wrapper to reflect authentication changes instantly
      if (loginContextUpdate) {
        loginContextUpdate(result.user);
      } else {
        // Fallback context initialization handle mapping parameter
        window.location.reload();
      }

      // Redirect student securely directly to their interactive dashboard profile space
      navigate("/dashboard");
    } catch (err) {
      setErrorFeedback(`❌ ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white border border-gray-200 p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
          Welcome Back
        </h2>
        <p className="text-xs text-gray-500 text-center mb-6">
          Log in with your university access credentials
        </p>

        {errorFeedback && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 text-xs rounded-xl font-semibold border border-red-100">
            {errorFeedback}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Email Address"
            type="text"
            name="email"
            placeholder="student@campus.edu"
            value={formData.email}
            onChange={handleChange}
          />
          <InputField
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />
          <Button
            type="submit"
            variant="primary"
            className="w-full mt-2"
            disabled={isLoading}
          >
            {isLoading ? "Verifying Secure Tokens..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
