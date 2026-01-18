const fs = require('fs');
const path = require('path');

export default function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Handle GET /api/items
  if (req.method === 'GET') {
    if (req.url === '/api/items' || req.url === '/items') {
      try {
        const itemsFolder = path.join(process.cwd(), 'src/data/items');
        
        if (!fs.existsSync(itemsFolder)) {
          return res.status(404).json({ error: 'Items folder not found' });
        }

        const files = fs.readdirSync(itemsFolder).filter(
          file => file.endsWith('.json') && !file.includes('(cópia)')
        );

        const items = [];
        const itemIds = new Set();

        files.forEach(file => {
          try {
            const filePath = path.join(itemsFolder, file);
            const itemData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            
            if (!itemIds.has(itemData.id)) {
              items.push(itemData);
              itemIds.add(itemData.id);
            }
          } catch (error) {
            console.error(`Error reading file ${file}:`, error.message);
          }
        });

        res.status(200).json({
          weapons: items.filter(item => item.isWeapon),
          gear: items.filter(item => !item.isWeapon && item.type !== 'Modification'),
          items: items
        });
      } catch (error) {
        console.error('Error loading items:', error);
        res.status(500).json({ error: 'Failed to load items', message: error.message });
      }
    } else {
      res.status(404).json({ error: 'Endpoint not found' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
