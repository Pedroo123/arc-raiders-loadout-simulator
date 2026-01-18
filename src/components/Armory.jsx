import { useState, useMemo } from 'react';
import ItemCard from './ItemCard';

export default function Armory({ items }) {
  const [nameFilter, setNameFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  // Get unique item types from all items
  const availableTypes = useMemo(() => {
    const types = new Set();
    items.forEach(item => {
      if (item.type) {
        types.add(item.type);
      }
    });
    return Array.from(types).sort();
  }, [items]);

  // Filter items based on name and type
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const displayName = typeof item.name === 'string' 
        ? item.name 
        : item.name?.en || item.id;
      
      const matchesName = displayName.toLowerCase().includes(nameFilter.toLowerCase());
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      
      return matchesName && matchesType;
    });
  }, [items, nameFilter, typeFilter]);

  return (
    <div className="armory-container">
      <div className="armory-header">
        <h2>Armory</h2>
        <span className="item-count">{filteredItems.length}</span>
      </div>

      <div className="armory-filters">
        <input
          type="text"
          className="name-filter"
          placeholder="Filter by name..."
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
        />

        <select
          className="type-filter"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          {availableTypes.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="items-list">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <ItemCard key={`${item.id}-${index}`} item={item} />
          ))
        ) : (
          <div className="no-items">No items found</div>
        )}
      </div>
    </div>
  );
}
