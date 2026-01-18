import { useState } from 'react';

export default function StatPanel({ stats, loadout }) {
  const [shareMessage, setShareMessage] = useState('');

  const generateShareUrl = () => {
    // Encode loadout data into URL
    const loadoutData = btoa(JSON.stringify(loadout));
    const url = `${window.location.origin}${window.location.pathname}?loadout=${encodeURIComponent(loadoutData)}`;
    return url;
  };

  const handleShare = async () => {
    try {
      const shareUrl = generateShareUrl();
      
      // Try using the native Share API first
      if (navigator.share) {
        await navigator.share({
          title: 'ARC Loadout',
          text: 'Check out my ARC Raiders loadout!',
          url: shareUrl,
        });
      } else {
        // Fallback to copying to clipboard
        await navigator.clipboard.writeText(shareUrl);
        setShareMessage('Link copied to clipboard!');
        setTimeout(() => setShareMessage(''), 2000);
      }
    } catch (err) {
      console.error('Share failed:', err);
      setShareMessage('Error sharing loadout');
    }
  };

  return (
    <div className="stat-panel">
      <h2>Loadout Stats</h2>
      <div className="stat">
        <span>Total DPS:</span>
        <strong>{stats.totalDPS.toFixed(1)}</strong>
      </div>
      <div className="stat">
        <span>Defense:</span>
        <strong>{stats.defense}</strong>
      </div>
      <div className="stat">
        <span>Total Weight:</span>
        <strong>{stats.totalWeight} kg</strong>
      </div>
      
      <button className="share-button" onClick={handleShare}>
        <span className="share-icon">📤</span>
        <span>Share This Build</span>
      </button>
      {shareMessage && <div className="share-message">{shareMessage}</div>}
    </div>
  );
}