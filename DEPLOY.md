# Deploying Break Tracker to Netlify

## Prerequisites

1. A [Netlify](https://www.netlify.com) account (free tier works great)
2. Your Supabase project already set up with the database schema
3. Supabase real-time enabled on all tables

## Quick Deploy Steps

### Option 1: Deploy from GitHub (Recommended)

1. **Push this project to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for Netlify deployment"
   git push origin main
   ```

2. **Connect to Netlify**:
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Netlify will auto-detect Next.js settings

3. **Configure Environment Variables**:
   - In Netlify dashboard, go to: Site settings → Environment variables
   - Add these two variables:
     - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   
4. **Deploy**:
   - Click "Deploy site"
   - Netlify will build and deploy automatically
   - Your site will be live at `https://your-site-name.netlify.app`

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**:
   ```bash
   netlify init
   netlify deploy --prod
   ```

4. **Set Environment Variables**:
   ```bash
   netlify env:set NEXT_PUBLIC_SUPABASE_URL "your-url"
   netlify env:set NEXT_PUBLIC_SUPABASE_ANON_KEY "your-key"
   ```

## Build Configuration

The `netlify.toml` file is already configured with:
- ✅ Next.js build command
- ✅ Next.js Netlify plugin
- ✅ Node.js 20 environment
- ✅ Legacy peer deps flag (for React 19)
- ✅ Proper redirects for client-side routing
- ✅ Security headers

## Post-Deployment Checklist

After your first deployment:

1. **Test Both Portals**:
   - Supervisor Dashboard: `https://your-site.netlify.app/`
   - Worker Portal: `https://your-site.netlify.app/worker`

2. **Verify Real-time Updates**:
   - Open Supervisor Dashboard in one browser tab
   - Open Worker Portal in another tab
   - Request a break as a worker
   - It should appear instantly on the supervisor dashboard (no refresh needed!)
   - Approve the break
   - Worker portal should update instantly showing queue position

3. **Check Browser Notifications**:
   - Allow notifications when prompted
   - Test that sound alerts work on both portals

## Custom Domain (Optional)

To use your own domain:

1. Go to Netlify: Site settings → Domain management
2. Click "Add custom domain"
3. Follow the instructions to update your DNS records
4. Netlify will automatically provision SSL certificate

## Troubleshooting

### Build Fails
- Check that environment variables are set in Netlify dashboard
- Verify Node.js version is 20 in build settings

### Real-time Not Working
- Ensure Supabase real-time is enabled (Database → Replication)
- Check browser console for WebSocket connection errors
- Verify environment variables are correctly set

### Site Loads but Shows Empty Dashboard
- Run the SQL schema in Supabase if not done yet
- Check that database tables exist
- Verify Supabase credentials are correct

## Performance Tips

- Netlify automatically handles:
  - CDN distribution (fast worldwide)
  - Automatic HTTPS/SSL
  - Continuous deployment on git push
  - Atomic deploys (zero downtime)
  - Instant rollback capability

## Cost

- **Netlify Free Tier**: 100GB bandwidth/month (plenty for most use cases)
- **Supabase Free Tier**: 500MB database, 2GB bandwidth/month
- Both scale up easily if needed

Your Break Tracker is production-ready and will work beautifully on Netlify! 🚀
