# 🎯 ARC Raiders Loadout Simulator

A fan-made web application for building and managing item loadouts for ARC Raiders. Test different weapon and gear combinations with real-time stats calculation.

![Status](https://img.shields.io/badge/Status-Ready%20for%20Deploy-green)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Quick Deploy to Vercel

Your app is configured and ready to deploy! Choose your path:

### 🟢 Easiest: Automated Setup
```bash
bash deploy.sh
```
This script verifies everything and shows next steps.

### 🟡 Manual: 3 Steps
1. Push to GitHub: `git push origin main`
2. Go to: https://vercel.com/new
3. Click "Deploy"

See [QUICK_DEPLOY.md](QUICK_DEPLOY.md) for detailed instructions.

## ✨ Features

### Loadout Management
- 🎯 **7 Loadout Slots**: Primary, Secondary, Augment, Shield, Healing, Grenade, Trap
- 📦 **Multi-Item Support**: Stack multiple items per slot
- 🔄 **Drag & Drop**: Intuitive item management
- ⚡ **Real-Time Stats**: DPS, Defense, Weight calculated instantly

### Item System
- 🔍 **Advanced Filtering**: Search by name and type
- ⭐ **Rarity System**: 5-tier visual hierarchy (Common → Legendary)
- 🖼️ **Item Details**: Comprehensive effect information
- 📊 **Multi-Language**: 20+ supported languages

### User Experience
- 🎨 **Professional UI**: Black/gold/blue glassmorphism design
- 📱 **Responsive Layout**: Works on all devices
- 🔗 **Share Loadouts**: Generate shareable URLs
- 📄 **Info Pages**: Privacy Policy & Contact information
- 🧭 **Easy Navigation**: Sidebar menu for quick access

## 🛠️ Local Development

### Prerequisites
- Node.js 16+ and npm
- Git

### Setup
```bash
npm install
npm run dev         # Starts both backend + React app
# Backend: http://localhost:5000
# Frontend: http://localhost:3000
```

### Available Scripts

```bash
npm start           # React development server
npm run build       # Production build
npm run server      # Node.js backend only
npm run dev         # Concurrent (server + React)
npm test            # Run tests
```

## 📁 Project Structure

```
arc-loadout-simulator/
├── src/
│   ├── components/           # React components
│   │   ├── Armory.jsx
│   │   ├── ItemCard.jsx
│   │   ├── LoadoutSlot.jsx
│   │   ├── StatPanel.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── Contacts.jsx
│   ├── hooks/
│   │   └── useLoadout.js     # State management
│   ├── data/items/           # Item JSON files
│   ├── App.jsx               # Main app
│   └── App.css               # All styling
├── api/
│   └── items.js              # Serverless backend (Vercel)
├── public/
│   └── index.html
├── vercel.json               # Vercel config
└── server.js                 # Local dev server
```

## 🔧 Configuration Files

- **[vercel.json](vercel.json)** - Vercel deployment configuration
- **[api/items.js](api/items.js)** - Serverless API function
- **[.vercelignore](.vercelignore)** - Deployment ignore patterns

## 📚 Documentation

| Document | Purpose | Read Time |
|----------|---------|-----------|
| [QUICK_DEPLOY.md](QUICK_DEPLOY.md) | 5-minute deployment guide | 5 min |
| [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) | Complete deployment docs | 10 min |
| [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) | Pre/post deployment checks | Reference |
| [DEPLOYMENT_READY.md](DEPLOYMENT_READY.md) | Technical setup overview | 15 min |
| [SERVER_SETUP.md](SERVER_SETUP.md) | Local server configuration | 10 min |

## 🎮 How to Use

1. **Browse Items**: Use the Armory panel to search and filter items
2. **Build Loadout**: Drag items to loadout slots (max stack sizes enforced)
3. **Check Stats**: Real-time calculation of DPS, Defense, and Weight
4. **Share**: Generate and share your loadout via URL

## 🚀 Deployed Version

Your app is ready for Vercel deployment with:

✅ Global CDN for fast loading
✅ Automatic HTTPS/SSL
✅ Serverless backend (no server to manage)
✅ Auto-deployments on Git push
✅ Free tier included
✅ One-click rollback
✅ Custom domain support

## 🔗 Live Deployment

After deploying to Vercel, your app will be available at:
```
https://your-app-name.vercel.app
```

## 💡 Deployment Benefits

| Feature | Benefit |
|---------|---------|
| **CDN** | 99.99% uptime, global fast access |
| **Auto HTTPS** | Security by default (free SSL) |
| **Git Integration** | Push to deploy, no manual steps |
| **Preview URLs** | Test changes before production |
| **Analytics** | Monitor traffic and performance |
| **Rollback** | Instant recovery if issues arise |
| **Scaling** | Automatically handles traffic spikes |

## 📝 Environment Variables

No secret keys required for basic deployment! If needed later, add in Vercel dashboard:
```
Settings > Environment Variables
```

## 🐛 Troubleshooting

### Items not loading after deploy?
→ Check Vercel Functions logs → `/api/items`

### Seeing old version?
→ Hard refresh (Ctrl+Shift+R) or clear cache

### API returns 404?
→ Verify `api/items.js` exists in project root

See [DEPLOYMENT_READY.md](DEPLOYMENT_READY.md#-troubleshooting) for more help.

## 📄 License

This is a fan-made simulator for ARC Raiders. All rights to ARC Raiders belong to their respective owners.

## 🤝 Contributing

Contributions welcome! Feel free to submit issues and enhancement requests.

## 📞 Support

- **Vercel Issues**: https://vercel.com/docs
- **React Help**: https://react.dev
- **GitHub Help**: https://docs.github.com

---

**Ready to launch?** Start with [QUICK_DEPLOY.md](QUICK_DEPLOY.md) 🚀

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
