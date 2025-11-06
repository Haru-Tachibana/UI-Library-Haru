import React from 'react';
import './Sidebar.css';

const Sidebar = ({ categories, activeTab, onTabChange, isOpen, onToggle }) => {
  return (
    <>
      <button className="sidebar-toggle" onClick={onToggle}>
        {isOpen ? '<' : '>'}
      </button>
      <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h3>Categories</h3>
        </div>
        <div className="sidebar-content">
          {categories.map(category => (
            <button
              key={category}
              className={`sidebar-item ${activeTab === category ? 'active' : ''}`}
              onClick={() => onTabChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={onToggle}></div>}
    </>
  );
};

export default Sidebar;

