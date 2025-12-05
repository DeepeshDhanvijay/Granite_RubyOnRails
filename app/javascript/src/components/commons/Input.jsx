import React from "react";

import classnames from "classnames";
import PropTypes from "prop-types";

const Input = ({
  type = "text",
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
  required = true,
  className = "",
}) => (
  <div className="flex flex-col gap-2">
    {label && (
      <label className="text-sm font-semibold text-gray-700">{label}</label>
    )}
    <input
      disabled={disabled}
      placeholder={placeholder}
      required={required}
      type={type}
      value={value}
      className={classnames("modern-input", [className], {
        "cursor-not-allowed opacity-60": disabled,
      })}
      onChange={onChange}
    />
  </div>
);

Input.propTypes = {
  type: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.node,
  placeholder: PropTypes.string,
  onChange: PropTypes.func,
  required: PropTypes.bool,
};

export default Input;
