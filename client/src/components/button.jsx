import React from "react";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}) => {
  const baseStyle =
    "px-5 py-2.5 font-medium rounded-lg transition duration-200 text-sm w-full md:w-auto text-center cursor-pointer";
  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white shadow-sm focus:ring-4 focus:ring-blue-200",
    secondary:
      "bg-gray-100 hover:bg-gray-200 text-gray-800 focus:ring-4 focus:ring-gray-200",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
