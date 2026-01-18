export default function ItemCard( { item } ) {
    
    const handleDragStart = (e) => {
        e.dataTransfer.setData('application/json', JSON.stringify(item))
    };

    // Get the English name or fallback to id
    const displayName = typeof item.name === 'string' 
        ? item.name 
        : item.name?.en || item.id;

    // Get image URL
    const imageUrl = item.imageFilename || item.icon;

    // Get damage value safely - look in effects.Damage or root Damage property
    const damageValue = item.effects?.Damage?.value || item.Damage?.value || item.damage || 0;
    
    // Get shield/mitigation value safely
    const shieldValue = item.type === 'Shield' ? (item.damageMitigation || 0) : 0;
    
    // Get healing value safely - only if > 0
    const healingValue = item.effects?.Healing?.value || 0;

    // Get rarity class for styling
    const getRarityClass = () => {
        if (item.rarity === 'Common') return 'rarity-common';
        if (item.rarity === 'Uncommon') return 'rarity-uncommon';
        if (item.rarity === 'Rare') return 'rarity-rare';
        if (item.rarity === 'Epic') return 'rarity-epic';
        if (item.rarity === 'Legendary') return 'rarity-legendary';
        return 'rarity-common';
    };

    return(
        <div
            className={`item-card ${getRarityClass()}`}
            draggable="true"
            onDragStart={handleDragStart}
            title={displayName}
        >
            {imageUrl && <img src={imageUrl} alt={displayName} />}
            <h4>{displayName}</h4>
            {damageValue > 0 && <p>Damage: {damageValue}</p>}
            {shieldValue > 0 && <p>Mitigation: {shieldValue}</p>}
            {healingValue > 0 && <p>Healing: {healingValue}</p>}
            {item.stackSize > 1 && <p className="stack-size">x{item.stackSize}</p>}
        </div>
    );
}