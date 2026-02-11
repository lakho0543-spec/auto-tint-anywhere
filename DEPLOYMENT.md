# Netlify Deployment Guide

## Step 1: Create Netlify Account
1. Go to https://netlify.com
2. Sign up with your preferred email
3. Verify your email address

## Step 2: Deploy Your Site
### Option A: Drag & Drop (Easiest)
1. Login to Netlify
2. Go to "Sites" section
3. Drag the entire `autotint_website` folder to the upload area
4. Netlify will automatically deploy your site

### Option B: Connect via GitHub
1. Push your code to a GitHub repository
2. In Netlify, click "New site from Git"
3. Choose GitHub and select your repository
4. Deploy with default settings

## Step 3: Configure Your Site
1. After deployment, go to "Site settings"
2. **Site information** → Edit site name (e.g., `autotint-anywhere`)
3. **Domain management** → Add custom domain if needed
4. **Build & deploy** → Keep default settings

## Step 4: Test Your Site
1. Visit your Netlify URL (e.g., `autotint-anywhere.netlify.app`)
2. Test all pages:
   - Home page loads
   - Navigation works
   - Booking system functions
   - Images display correctly
   - Mobile responsiveness

## Step 5: Go Live
1. **Update contact information** in all HTML files
2. **Add Google Analytics** (optional)
3. **Submit to Google Search Console**
4. **Share on social media**

## Important Notes
- Your site URL will be: `your-site-name.netlify.app`
- All changes to your HTML files will auto-deploy
- No server maintenance required
- Free SSL certificate included
- 24/7 uptime

## Troubleshooting
**Images not loading?**
- Check image paths are correct
- Ensure images are in the `images/` folder

**Form not working?**
- This is a demo form; for real bookings, connect to:
  - Calendly
  - Square Appointments
  - Google Calendar API

**Mobile issues?**
- Test on different devices
- Check viewport meta tag

## Next Steps
1. **Add real booking integration** (Calendly recommended)
2. **Connect Google Analytics** for traffic tracking
3. **Set up email** (info@autotintanywhere.com)
4. **Add social media links** to actual profiles

## Support
For deployment help, contact your developer or Netlify support.