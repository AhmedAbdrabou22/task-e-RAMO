// components/Header.tsx
import React from "react";
import "../../styles/Header.css";

type HeaderProps = {
    title: string;
    description?: string;
};

const Header: React.FC<HeaderProps> = ({ title, description }) => {
    return (
        <div className="header-bg py-32 px-4">
            <h1 className="header-title">{title}</h1>
            {description && <p className="header-description">{description}</p>}
        </div>
    );
};

export default Header;