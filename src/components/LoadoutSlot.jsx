export default function LoadoutSlot({ type, items = [], onDrop, onRemove }) {
  const handleDragOver = (e) => e.preventDefault();
  
  const handleDrop = (e) => {
    e.preventDefault();
    const itemData = JSON.parse(e.dataTransfer.getData('application/json'));
    
    // Check if item already exists in this slot
    const itemCount = items.filter(item => item.id === itemData.id).length;
    const stackSize = itemData.stackSize || 1;
    
    // Prevent adding if stack limit is reached
    if (itemCount >= stackSize) {
      console.warn(`Cannot add ${itemData.id}: Stack limit of ${stackSize} reached for this item`);
      return;
    }
    
    onDrop(itemData, type);
  };

  const handleRemoveItem = (index) => {
    onRemove(type, index);
  };

  return (
    <div
      className={`loadout-slot ${type}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {items.length > 0 ? (
        <div className="equipped-items">
          {items.map((item, index) => {
            const displayName = typeof item.name === 'string' 
              ? item.name 
              : item.name?.en || item.id;
            const imageUrl = item.imageFilename || item.icon;

            return (
              <div key={index} className="equipped-item">
                {imageUrl && <img src={imageUrl} alt={displayName} />}
                <span>{displayName}</span>
                <button 
                  className="remove-item-btn" 
                  onClick={() => handleRemoveItem(index)}
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-slot">Drop {type} here</div>
      )}
    </div>
  );
}