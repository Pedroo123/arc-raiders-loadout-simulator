import { useState, useEffect } from 'react';
import { useLoadout } from './hooks/useLoadout';
import Armory from './components/Armory';
import LoadoutSlot from './components/LoadoutSlot';
import StatPanel from './components/StatPanel';
import PrivacyPolicy from './components/PrivacyPolicy';
import Contacts from './components/Contacts';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [currentPage, setCurrentPage] = useState('simulator'); // 'simulator', 'privacy', 'contacts'
  const { loadout, setLoadout, stats, removeItem, clearLoadout } = useLoadout();

  useEffect(() => {
    fetch('/api/items')
      .then(res => res.json())
      .then(data => {
        // Combine all items from different categories
        const allItems = [
          ...(data.weapons || []),
          ...(data.gear || []),
          ...(data.items?.filter(item => !data.weapons?.includes(item) && !data.gear?.includes(item)) || [])
        ];
        
        // Deduplicate items by ID
        const uniqueItems = Array.from(
          new Map(allItems.map(item => [item.id, item])).values()
        );
        
        setItems(uniqueItems);
        console.log(`Loaded ${uniqueItems.length} unique items from server (${allItems.length} total before dedup)`);
      })
      .catch(err => console.error('Failed to load items:', err));
  }, []);

  // Handle shared loadout from URL parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedLoadout = params.get('loadout');
    
    if (sharedLoadout) {
      try {
        const decodedLoadout = JSON.parse(atob(decodeURIComponent(sharedLoadout)));
        setLoadout(decodedLoadout);
        console.log('Loaded shared loadout from URL');
      } catch (err) {
        console.error('Failed to load shared loadout:', err);
      }
    }
  }, [setLoadout]);

  const handleDrop = (item, slotType) => {
    setLoadout(prev => ({ ...prev, [slotType]: [...prev[slotType], item] }));
  };

  return (
    <div className="app">
      {/* LEFT SIDEBAR NAVIGATION */}
      <nav className="sidebar-nav">
        <button 
          className={`nav-button ${currentPage === 'simulator' ? 'active' : ''}`}
          onClick={() => setCurrentPage('simulator')}
          title="Loadout Simulator"
        >
          <span className="nav-icon">🎯</span>
          <span className="nav-label">Simulator</span>
        </button>
        
        <button 
          className={`nav-button ${currentPage === 'privacy' ? 'active' : ''}`}
          onClick={() => setCurrentPage('privacy')}
          title="Privacy Policy"
        >
          <span className="nav-icon">🔒</span>
          <span className="nav-label">Privacy</span>
        </button>
        
        <button 
          className={`nav-button ${currentPage === 'contacts' ? 'active' : ''}`}
          onClick={() => setCurrentPage('contacts')}
          title="Contact Us"
        >
          <span className="nav-icon">📧</span>
          <span className="nav-label">Contacts</span>
        </button>
      </nav>

      <div className="app-content">
        {currentPage === 'simulator' && (
          <>
            <h1>ARC Raiders Loadout Simulator</h1>
            
            <div className="simulator-container">
              {/* ARMORY */}
              <Armory items={items} />

              {/* LOADOUT AREA */}
              <div className="loadout-area">
                <div className="loadout-header">
                  <h2>Loadout</h2>
                  <button className="reset-btn" onClick={clearLoadout} title="Clear all items">
                    Reset
                  </button>
                </div>
                <LoadoutSlot
                  type="primary"
                  items={loadout.primary}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
                <LoadoutSlot
                  type="secondary"
                  items={loadout.secondary}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
                <LoadoutSlot
                  type="augment"
                  items={loadout.augment}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
                <LoadoutSlot
                  type="shield"
                  items={loadout.shield}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
                <LoadoutSlot
                  type="healing"
                  items={loadout.healing}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
                <LoadoutSlot
                  type="grenade"
                  items={loadout.grenade}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
                <LoadoutSlot
                  type="trap"
                  items={loadout.trap}
                  onDrop={handleDrop}
                  onRemove={removeItem}
                />
              </div>

              {/* STATS PANEL */}
              <StatPanel stats={stats} loadout={loadout} />
            </div>

            {/* FOOTER */}
            <footer className="app-footer">
              <p>
                <strong>Disclaimer:</strong> This is a fan-made loadout simulator for ARC Raiders. 
                Item data and game mechanics are based on public information and may not reflect current game state.
              </p>
              <p>
                <strong>Keep in mind that some items do not have damage values, hence the info missing in some cards</strong>
              </p>
              <p>
                ARC Raiders is a trademark of its respective owners. This simulator is created for informational purposes.
              </p>
            </footer>
          </>
        )}

        {currentPage === 'privacy' && <PrivacyPolicy />}
        {currentPage === 'contacts' && <Contacts />}
      </div>
    </div>
  );
}

export default App;