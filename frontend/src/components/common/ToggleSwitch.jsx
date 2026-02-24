import React from 'react';

const ToggleSwitch = ({ 
  leftLabel, 
  rightLabel, 
  leftIcon, 
  rightIcon, 
  checked, 
  onChange,
  leftValue,
  rightValue
}) => {
  return (
    <div className="method-container">
      <span className={`method-label ${!checked ? 'active' : ''}`}>
        <i className={`fas fa-${leftIcon}`}></i>
        {leftLabel}
      </span>
      
      <label className="switch">
        <input 
          type="checkbox" 
          checked={checked}
          onChange={(e) => onChange(e.target.checked ? rightValue : leftValue)}
        />
        <span className="slider round"></span>
      </label>

      <span className={`method-label ${checked ? 'active' : ''}`}>
        <i className={`fas fa-${rightIcon}`}></i>
        {rightLabel}
      </span>
    </div>
  );
};

export default ToggleSwitch;