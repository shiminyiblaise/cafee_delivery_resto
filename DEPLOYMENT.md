# Deployment Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```
This creates an optimized production build in the `dist` folder.

### 4. Preview Production Build
```bash
npm run preview
```

## Environment Variables
Create a `.env` file in the root directory:
```
VITE_APP_NAME=Figure EAT Out CAFÉ
VITE_API_URL=https://your-api-url.com
```

## Deployment Options

### Option 1: Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Your app will be deployed automatically

### Option 2: Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or use Netlify CLI: `netlify deploy --prod`

### Option 3: GitHub Pages
1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

### Option 4: Docker
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

Build and run:
```bash
docker build -t cafe-app .
docker run -p 5173:5173 cafe-app
```

## Post-Deployment Checklist
- [ ] Test all routes and pages
- [ ] Verify admin login works (admin237 / 2468admin)
- [ ] Test cart functionality
- [ ] Check theme toggle
- [ ] Verify language switcher
- [ ] Test on mobile devices
- [ ] Check all payment method logos display
- [ ] Verify date/time updates in real-time
- [ ] Test error boundary with intentional errors
- [ ] Check console for any errors or warnings

## Performance Optimization
- Images are optimized and served from CDN
- Code splitting enabled by default with Vite
- Lazy loading for routes (can be added)
- Minification and tree-shaking in production build

## Security Considerations
- All user inputs are sanitized
- HTTPS recommended for production
- Regular dependency updates
- Environment variables for sensitive data
- CORS configuration for API calls

## Monitoring and Analytics
Consider adding:
- Google Analytics
- Sentry for error tracking
- LogRocket for session replay
- Uptime monitoring service

## Support
For issues or questions, refer to:
- README.md for features
- SECURITY.md for security details
- GitHub issues for bug reports
