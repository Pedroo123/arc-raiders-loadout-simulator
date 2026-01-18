import { useState, useEffect } from "react";

export const useLoadout = (initialItems) => {

    const [loadout, setLoadout] = useState({
        primary: [],
        secondary: [],
        augment: [],
        shield: [],
        healing: [],
        grenade: [],
        trap: []
    });

    const calculateStats = () => {
        
        // Flatten all items from all slots
        const allItems = Object.values(loadout).flat();

        // Calculate DPS from items - look in effects.Damage or root Damage property
        const totalDPS = allItems.reduce((sum, item) => {
            const damage = item.effects?.Damage?.value || item.Damage?.value || item.damage || 0;
            const damageNum = typeof damage === 'string' ? parseFloat(damage) : damage;
            return sum + (damageNum || 0);
        }, 0);

        // Calculate defense from shields (type === 'Shield' and damageMitigation > 0)
        const defense = allItems.reduce((sum, item) => {
            if (item.type === 'Shield' && item.damageMitigation) {
                const mitigationValue = typeof item.damageMitigation === 'string' 
                    ? parseFloat(item.damageMitigation) 
                    : item.damageMitigation;
                return sum + (mitigationValue || 0);
            }
            return sum;
        }, 0);

        // Calculate total weight from all items
        const totalWeight = allItems.reduce((sum, item) => {
            return sum + (item.weightKg || 0);
        }, 0);

        return {
            totalDPS: totalDPS || 0,
            defense: defense || 0,
            totalWeight: parseFloat(totalWeight.toFixed(2)) || 0
        }
    };

    const removeItem = (slotType, index) => {
        setLoadout(prev => ({
            ...prev,
            [slotType]: prev[slotType].filter((_, i) => i !== index)
        }));
    };

    const clearLoadout = () => {
        setLoadout({
            primary: [],
            secondary: [],
            augment: [],
            shield: [],
            healing: [],
            grenade: [],
            trap: []
        });
    };

    return { loadout, setLoadout, stats: calculateStats(), removeItem, clearLoadout };
};