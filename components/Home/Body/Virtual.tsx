"use client";
import React, { useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import "../../../styles/Hero.css";

const Virtual = () => {
    const [activeTab, setActiveTab] = useState("Meeting Rooms");
    const tabs = ["Shared Space", "Private Offices", "Meeting Rooms", "Virtual Offices"];

    return (
        <div className="virtual-container">
            <div className="virtual-tabs">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`virtual-tab ${activeTab === tab ? "active" : ""}`}
                    >
                        <FaSearch className="text-gray-400" />
                        {tab}
                    </button>
                ))}
            </div>

            <div className="virtual-input-section">
                <div className="virtual-input-wrapper">
                    <input type="text" placeholder="Search Here..." />
                    <button className="virtual-nearby-btn">
                        <FaMapMarkerAlt />
                        Search Nearby
                    </button>
                </div>

                <button className="virtual-search-btn">Search</button>
            </div>
        </div>
    );
};

export default Virtual;