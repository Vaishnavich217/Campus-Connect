import React from "react";

const Card = ({ title, children, className = "" }) => {
  return (
    <div
      className={`bg-white border border-gray-100 rounded-xl shadow-xs p-6 hover:shadow-md transition duration-200 ${className}`}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-50 pb-2">
          {title}
        </h3>
      )}
      <div className="text-gray-600 text-sm leading-relaxed">{children}</div>
    </div>
  );
};

export default Card;
