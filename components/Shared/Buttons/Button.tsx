import React from "react";
import "../../../styles/NavBar.css";

type ButtonProps = {
  text: string;
  color?: string;
  textColor?: string;
  onClick?: () => void;
};

const Button = ({
  text,
  color = "var(--color-action)",
  textColor = "#ffffff",
  onClick,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="button"
      style={{ backgroundColor: color, color: textColor }}
    >
      {text}
    </button>
  );
};

export default Button;