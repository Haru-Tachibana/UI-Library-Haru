import React, { useState } from 'react';
import './ComponentCard.css';

const ComponentCard = ({ component, onClick }) => {
  const [switchChecked, setSwitchChecked] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState(false);

  const handlePreviewClick = (e) => {
    e.stopPropagation();
  };

  const handleViewCodeClick = (e) => {
    e.stopPropagation();
    onClick(component);
  };

  const renderPreview = () => {
    switch (component.preview) {
      case 'button-primary':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <button 
              className="preview-button preview-button-primary"
              onClick={(e) => e.stopPropagation()}
            >
              Click Me
            </button>
          </div>
        );
      case 'button-secondary':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <button 
              className="preview-button preview-button-secondary"
              onClick={(e) => e.stopPropagation()}
            >
              Click Me
            </button>
          </div>
        );
      case 'button-icon':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <button 
              className="preview-button preview-button-icon"
              onClick={(e) => e.stopPropagation()}
            >
              Icon Click Me
            </button>
          </div>
        );
      case 'button-loading':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <button 
              className="preview-button preview-button-loading"
              onClick={(e) => e.stopPropagation()}
            >
              Loading...
            </button>
          </div>
        );
      case 'button-group':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-button-group">
              <button 
                className="preview-button-small"
                onClick={(e) => e.stopPropagation()}
              >
                One
              </button>
              <button 
                className="preview-button-small"
                onClick={(e) => e.stopPropagation()}
              >
                Two
              </button>
              <button 
                className="preview-button-small"
                onClick={(e) => e.stopPropagation()}
              >
                Three
              </button>
            </div>
          </div>
        );
      case 'card-actions':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-card">
              <div className="preview-card-body">
                <div className="preview-line"></div>
                <div className="preview-line short"></div>
              </div>
              <div className="preview-card-footer">
                <div className="preview-button-small"></div>
                <div className="preview-button-small"></div>
              </div>
            </div>
          </div>
        );
      case 'progress-label':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-progress-labeled">
              <div className="preview-progress-header">
                <div className="preview-line-short"></div>
                <div className="preview-line-short"></div>
              </div>
              <div className="preview-progress-bar">
                <div className="preview-progress-fill" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        );
      case 'input-text':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-input-group">
              <div className="preview-label"></div>
              <div className="preview-input"></div>
            </div>
          </div>
        );
      case 'input-textarea':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-input-group">
              <div className="preview-label"></div>
              <div className="preview-textarea"></div>
            </div>
          </div>
        );
      case 'input-select':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-input-group">
              <div className="preview-label"></div>
              <div className="preview-select"></div>
            </div>
          </div>
        );
      case 'modal':
      case 'modal-confirm':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-modal">
              <div className="preview-modal-header"></div>
              <div className="preview-modal-body">
                <div className="preview-line"></div>
                <div className="preview-line short"></div>
              </div>
            </div>
          </div>
        );
      case 'dropdown':
      case 'dropdown-search':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-dropdown">
              <div 
                className="preview-dropdown-button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen(!dropdownOpen);
                }}
              ></div>
              {dropdownOpen && (
                <div className="preview-dropdown-menu">
                  <div 
                    className="preview-dropdown-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDropdownOpen(false);
                    }}
                  ></div>
                  <div 
                    className="preview-dropdown-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDropdownOpen(false);
                    }}
                  ></div>
                  <div 
                    className="preview-dropdown-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDropdownOpen(false);
                    }}
                  ></div>
                </div>
              )}
            </div>
          </div>
        );
      case 'badge':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-badge">Badge</div>
          </div>
        );
      case 'badge-count':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-badge preview-badge-count">99</div>
          </div>
        );
      case 'alert-success':
      case 'alert-error':
      case 'alert-warning':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-alert">
              <div className="preview-line"></div>
              <div className="preview-line short"></div>
            </div>
          </div>
        );
      case 'tabs':
      case 'tabs-content':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-tabs">
              <div 
                className={`preview-tab ${activeTab === 0 ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(0);
                }}
              ></div>
              <div 
                className={`preview-tab ${activeTab === 1 ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(1);
                }}
              ></div>
              <div 
                className={`preview-tab ${activeTab === 2 ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(2);
                }}
              ></div>
            </div>
          </div>
        );
      case 'tooltip':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-tooltip-wrapper">
              <div className="preview-button-small"></div>
              <div className="preview-tooltip">Tooltip</div>
            </div>
          </div>
        );
      case 'spinner':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-spinner"></div>
          </div>
        );
      case 'spinner-dots':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-dots-loader">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        );
      case 'accordion':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-accordion">
              <div className="preview-accordion-item">
                <div 
                  className="preview-accordion-header"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccordionOpen(!accordionOpen);
                  }}
                ></div>
                {accordionOpen && (
                  <div className="preview-accordion-content">
                    <div className="preview-line"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'pagination':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-pagination">
              <div className="preview-button-small"></div>
              <div className="preview-line-short"></div>
              <div className="preview-button-small"></div>
            </div>
          </div>
        );
      case 'card':
      case 'card-image':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-card">
              <div className="preview-card-header"></div>
              <div className="preview-card-body">
                <div className="preview-line"></div>
                <div className="preview-line short"></div>
              </div>
            </div>
          </div>
        );
      case 'progress-linear':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-progress-bar">
              <div className="preview-progress-fill" style={{ width: '65%' }}></div>
            </div>
          </div>
        );
      case 'progress-circular':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-circular-progress">
              <div className="preview-circle">65%</div>
            </div>
          </div>
        );
      case 'switch':
      case 'switch-label':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-switch-wrapper">
              <div 
                className={`preview-switch ${switchChecked ? 'checked' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSwitchChecked(!switchChecked);
                }}
              >
                <div className="preview-switch-slider"></div>
              </div>
            </div>
          </div>
        );
      case 'search':
      case 'search-filter':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-search-bar">
              <span className="preview-search-icon">Search</span>
              <div className="preview-search-input"></div>
            </div>
          </div>
        );
      case 'nav-horizontal':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-nav-horizontal">
              <div className="preview-nav-item"></div>
              <div className="preview-nav-item"></div>
              <div className="preview-nav-item"></div>
            </div>
          </div>
        );
      case 'nav-vertical':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-nav-vertical">
              <div className="preview-nav-item"></div>
              <div className="preview-nav-item"></div>
              <div className="preview-nav-item"></div>
            </div>
          </div>
        );
      case 'icon-library':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-icon-grid">
              <div className="preview-icon-item"></div>
              <div className="preview-icon-item"></div>
              <div className="preview-icon-item"></div>
              <div className="preview-icon-item"></div>
            </div>
          </div>
        );
      case 'icon-svg':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-svg-icon">
              <div className="preview-icon-shape"></div>
            </div>
          </div>
        );
      case 'animation-fade':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-fade-box"></div>
          </div>
        );
      case 'animation-slide':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-slide-box"></div>
          </div>
        );
      case 'animation-bounce':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-bounce-box"></div>
          </div>
        );
      case 'animation-pulse':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-pulse-box"></div>
          </div>
        );
      case 'hamburger':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-hamburger">
              <div className="preview-hamburger-line"></div>
              <div className="preview-hamburger-line"></div>
              <div className="preview-hamburger-line"></div>
            </div>
          </div>
        );
      case 'back-to-top':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-back-to-top">
              <div className="preview-arrow-up"></div>
            </div>
          </div>
        );
      case 'prev-next':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-prev-next">
              <div className="preview-button-small"></div>
              <div className="preview-button-small"></div>
            </div>
          </div>
        );
      case 'audio-player':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-audio-player">
              <div className="preview-play-button"></div>
              <div className="preview-progress-bar">
                <div className="preview-progress-fill" style={{ width: '40%' }}></div>
              </div>
            </div>
          </div>
        );
      case 'video-player':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-video-player">
              <div className="preview-video-screen"></div>
              <div className="preview-video-controls">
                <div className="preview-play-button"></div>
                <div className="preview-progress-bar">
                  <div className="preview-progress-fill" style={{ width: '30%' }}></div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'mp3-player':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-mp3-player">
              <div className="preview-track-info">
                <div className="preview-line"></div>
                <div className="preview-line short"></div>
              </div>
              <div className="preview-mp3-controls">
                <div className="preview-button-small"></div>
                <div className="preview-button-small"></div>
                <div className="preview-button-small"></div>
              </div>
            </div>
          </div>
        );
      case 'image-gallery':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-image-gallery">
              <div className="preview-thumbnail"></div>
              <div className="preview-thumbnail"></div>
              <div className="preview-thumbnail"></div>
              <div className="preview-thumbnail"></div>
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-calendar">
              <div className="preview-calendar-header">
                <div className="preview-button-small"></div>
                <div className="preview-line-short"></div>
                <div className="preview-button-small"></div>
              </div>
              <div className="preview-calendar-grid">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                  <div key={i} className="preview-calendar-day">{day}</div>
                ))}
                {Array.from({ length: 28 }).map((_, i) => (
                  <div key={i} className="preview-calendar-date"></div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'weather':
        return (
          <div className="preview-container" onClick={handlePreviewClick}>
            <div className="preview-weather">
              <div className="preview-weather-header">
                <div className="preview-line-short"></div>
              </div>
              <div className="preview-weather-body">
                <div className="preview-weather-temp">22°C</div>
                <div className="preview-line-short"></div>
                <div className="preview-weather-icon"></div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="preview-placeholder">Preview</div>;
    }
  };

  return (
    <div className="component-card">
      <div className="card-preview">
        {renderPreview()}
      </div>
      <div className="card-info">
        <div className="card-header-info">
          <h3 className="card-title">{component.name}</h3>
        </div>
        <p className="card-description">{component.description}</p>
        <div className="card-footer">
          <span className="view-code" onClick={handleViewCodeClick}>View Code →</span>
        </div>
      </div>
    </div>
  );
};

export default ComponentCard;

