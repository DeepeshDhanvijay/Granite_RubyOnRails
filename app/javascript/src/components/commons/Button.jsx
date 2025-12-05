import React from "react";

import classnames from "classnames";
import PropTypes from "prop-types";

const noop = () => {};

const Button = ({
  size = "medium",
  style = "primary",
  type = "button",
  buttonText,
  onClick = noop,
  loading,
  className = "",
  icon,
  disabled = false,
}) => {
  const handleClick = e => {
    if (!(disabled || loading)) return onClick(e);

    return null;
  };

  return (
    <button
      disabled={disabled || loading}
      type={type}
      className={classnames(
        [className],
        "modern-button relative flex items-center justify-center gap-x-2 transition-all duration-200",
        {
          "px-6 py-3": size === "medium",
          "px-4 py-2": size === "small",
          "bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-soft hover:from-primary-700 hover:to-primary-800":
            !loading && style === "primary",
          "bg-gray-100 text-gray-700 hover:bg-gray-200":
            !loading && style === "secondary",
          "bg-gray-300 text-gray-600": loading,
          "cursor-wait": loading,
          "cursor-not-allowed opacity-50": disabled,
        }
      )}
      onClick={handleClick}
    >
      {loading && (
        <svg
          className="h-5 w-5 animate-spin text-white"
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            fill="currentColor"
          />
        </svg>
      )}
      {icon && !loading && <i className={`ri-${icon} text-lg`} />}
      {loading ? "Loading..." : buttonText}
    </button>
  );
};

Button.propTypes = {
  type: PropTypes.string,
  buttonText: PropTypes.string,
  loading: PropTypes.bool,
  onClick: PropTypes.func,
};
export default Button;
