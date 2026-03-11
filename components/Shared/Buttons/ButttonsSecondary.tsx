import React from "react";
import "../../../styles/NavBar.css";

type ButtonSecondaryProps = {
  text: string;
  color?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
};

const ButtonSecondary = ({
  text,
  color = "var(--color-action)",
  icon,
  onClick,
}: ButtonSecondaryProps) => {
  return (
    <button
      onClick={onClick}
      className="button-secondary"
      style={{
        borderColor: color,
        color: color,
      }}
    >
      {icon}
      {text}
    </button>
  );
};

export default ButtonSecondary;