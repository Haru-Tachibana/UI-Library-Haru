import React, { useState, useEffect, useRef } from 'react';
import ComponentCard from './components/ComponentCard';
import CodeModal from './components/CodeModal';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import componentsData from './data/components.json';
import './App.css';

function App() {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const edgeHoverTimeoutRef = useRef(null);

  // Handle window resize to update sidebar state
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle mouse edge detection for sidebar
  useEffect(() => {
    const handleMouseMove = (e) => {
      const edgeThreshold = 10; // pixels from left edge
      
      if (e.clientX <= edgeThreshold && !sidebarOpen) {
        // Mouse is at left edge and sidebar is closed
        if (edgeHoverTimeoutRef.current) {
          clearTimeout(edgeHoverTimeoutRef.current);
        }
        setSidebarOpen(true);
      } else if (e.clientX > 300 && sidebarOpen && window.innerWidth < 1024) {
        // Mouse moved away from sidebar area (on mobile/tablet)
        if (edgeHoverTimeoutRef.current) {
          clearTimeout(edgeHoverTimeoutRef.current);
        }
        edgeHoverTimeoutRef.current = setTimeout(() => {
          setSidebarOpen(false);
        }, 500); // Close after 500ms of mouse being away
      }
    };

    const handleMouseLeave = () => {
      if (window.innerWidth < 1024 && sidebarOpen) {
        if (edgeHoverTimeoutRef.current) {
          clearTimeout(edgeHoverTimeoutRef.current);
        }
        edgeHoverTimeoutRef.current = setTimeout(() => {
          setSidebarOpen(false);
        }, 500);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (edgeHoverTimeoutRef.current) {
        clearTimeout(edgeHoverTimeoutRef.current);
      }
    };
  }, [sidebarOpen]);

  // Get all categories from the data
  const categories = Object.keys(componentsData);

  // Set first category as active by default
  useEffect(() => {
    if (categories.length > 0 && !activeTab) {
      setActiveTab(categories[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Flatten all components for search
  const allComponents = Object.entries(componentsData).flatMap(([category, components]) =>
    components.map(comp => ({ ...comp, category }))
  );

  // Get components for active tab
  const getActiveTabComponents = () => {
    if (!activeTab) return [];
    return componentsData[activeTab] || [];
  };

  // Filter components based on search and active tab
  const filteredComponents = (() => {
    const tabComponents = getActiveTabComponents();
    
    if (!searchTerm) {
      return tabComponents;
    }

    return tabComponents.filter(component => {
      const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           component.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
  })();

  // If searching, show all matching components across all tabs
  const searchResults = searchTerm
    ? allComponents.filter(component => {
        const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             component.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
      })
    : [];

  const displayComponents = searchTerm ? searchResults : filteredComponents;

  const handleCardClick = (component) => {
    setSelectedComponent(component);
  };

  const handleCloseModal = () => {
    setSelectedComponent(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">My UI Library</h1>
          <p className="app-subtitle">A collection of reusable UI components</p>
        </div>
      </header>

      <main className="app-main">
        <Sidebar
          categories={categories}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <div className="container">
            <div className="search-section">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search components..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            {searchTerm && searchResults.length > 0 && (
              <div className="search-results-header">
                <h2>Search Results ({searchResults.length})</h2>
              </div>
            )}

            {!searchTerm && activeTab && (
              <div className="category-header">
                <h2>{activeTab}</h2>
              </div>
            )}

            <div className="components-grid">
              {displayComponents.length > 0 ? (
                displayComponents.map(component => (
                  <ComponentCard
                    key={component.id}
                    component={component}
                    onClick={handleCardClick}
                  />
                ))
              ) : (
                <div className="no-results">
                  <p>No components found. Try adjusting your search or select a different category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {selectedComponent && (
        <CodeModal
          component={selectedComponent}
          onClose={handleCloseModal}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;

