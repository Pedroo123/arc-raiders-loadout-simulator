# Vercel Deployment Guide

## Prerequisites
- Vercel account (free tier available at https://vercel.com)
- GitHub account with the repository pushed

## Deployment Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 2. Connect to Vercel
1. Go to https://vercel.com/new
2. Import the GitHub repository
3. Select the repository: `arc-loadout-simulator`

### 3. Configure Environment Variables
In Vercel project settings, add:
- `REACT_APP_API_URL`: Leave empty (uses relative `/api`)

### 4. Build Settings
- Framework: `Create React App`
- Build Command: `npm run build`
- Output Directory: `build`
- Install Command: `npm install`

### 5. Deploy
Click "Deploy" - Vercel will automatically build and deploy the project.

## Environment Configuration

### Local Development
```bash
npm run build  # Build React app
npm run start   # Start React dev server
```

### Production (Vercel)
- Frontend is automatically built and served
- API endpoints are served from `/api/` directory
- All CORS and rate limiting handled by Vercel's infrastructure

## API Endpoints

After deployment, all API calls will use:
- `/api/items` - Gets all items (automatically proxied to serverless function)

## Notes

- The `server.js` file is only for local development
- On Vercel, API routes are in the `api/` directory
- Item data is stored in `src/data/items/` folder and deployed with the app
- All item JSON files are bundled during build

## Troubleshooting

### Items not loading
- Check that `src/data/items/` folder contains `.json` files
- Ensure no files end with `(cópia)` - these are filtered out
- Check browser console for CORS errors

### API 404 errors
- Verify the `api/items.js` file exists
- Check Vercel deployment logs in dashboard
- Ensure build completed successfully

### Rate limiting issues
- Vercel has built-in rate limiting
- Clear browser cache if seeing repeated 429 errors

## Custom Domain
After deployment:
1. Go to Vercel project settings
2. Add custom domain under "Domains"
3. Follow DNS configuration instructions

## Support
For Vercel-specific issues, check: https://vercel.com/docs
