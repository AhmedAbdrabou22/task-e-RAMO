'use client'
import React, { useState } from "react";
import { FaUsers, FaBuilding, FaChalkboard, FaLaptop } from "react-icons/fa";
import "../../../styles/workspaceTabs.css";

const tabs = [
    { id: 1, name: "Shared Space", icon: <FaUsers /> },
    { id: 2, name: "Private Offices", icon: <FaBuilding /> },
    { id: 3, name: "Meeting Rooms", icon: <FaChalkboard /> },
    { id: 4, name: "Virtual Offices", icon: <FaLaptop /> },
];

const WorkspaceTabs = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (
        <div className="workspace-tabs-wrapper">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`workspace-tab ${activeTab === tab.id ? "active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                >
                    <span className="tab-icon">{tab.icon}</span>
                    <span className="tab-text">{tab.name}</span>
                </button>
            ))}
        </div>
    );
};

export default WorkspaceTabs;