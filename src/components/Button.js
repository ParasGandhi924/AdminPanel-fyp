import React from "react";

function Button({ children, onClick, className }) {
  return (
    <button className={className ? className : "btn"} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
