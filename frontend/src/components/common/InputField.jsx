import React from 'react';

const InputField = ({ 
  type = 'text', 
  placeholder, 
  icon, 
  value, 
  onChange, 
  required = false,
  pattern,
  title,
  className = ''
}) => {
  return (
    <div className={`relative w-full my-2.5 ${className}`}>
      <i className={`fas fa-${icon} absolute left-4 top-1/2 -translate-y-1/2 text-gray-500`}></i>
      <input 
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        pattern={pattern}
        title={title}
        className="w-full py-3.5 pl-10 pr-4 rounded-lg border-2 border-gray-200 bg-gray-50 focus:outline-none focus:border-[#4361ee] transition"
      />
    </div>
  );
};

export default InputField;