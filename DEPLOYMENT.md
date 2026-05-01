# ByteBuddy Deployment Guide 🚀

## Overview
This guide will help you deploy ByteBuddy to:
- **Frontend**: Vercel (free)
- **Backend**: Render (free tier with auto-sleep after 15 min inactivity)
- **Database**: MongoDB Atlas (already configured)

---

## Step 1: Prepare the Repository

### 1.1 Initialize Git (if not already done)
```bash
cd d:\ByteBuddy
git init
git add .
git commit -m "Initial commit: ByteBuddy App"
```

### 1.2 Create .gitignore files

**frontend/.gitignore:**
```
node_modules/
build/
.env.local
.DS_Store
```

**backend/.gitignore:**
```
node_modules/
.env
.DS_Store
```

### 1.3 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/bytebuddy.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### 2.1 Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub

### 2.2 Create New Web Service
1. Dashboard → New → Web Service
2. Connect your GitHub repository
3. Fill in details:
   - **Name**: `bytebuddy-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Region**: Choose closest to you

### 2.3 Add Environment Variables
Click "Advanced" and add:
```
MONGODB_URI = mongodb+srv://medmitra385_db_user:hvvecjfjfnky4QPu@cluster0.uswefyo.mongodb.net/?appName=Cluster0
GROQ_API_KEY = your_groq_api_key
JWT_SECRET = your_jwt_secret_key
```

### 2.4 Deploy
Click "Create Web Service" → Wait for deployment

✅ Your backend URL will be: `https://bytebuddy-backend.onrender.com`

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

### 3.2 Import Project
1. Dashboard → Add New → Project
2. Select your `bytebuddy` repository
3. Framework: **Create React App**
4. Root Directory: `./frontend`

### 3.3 Add Environment Variables
In Build & Development Settings, add:
```
REACT_APP_API_URL = https://bytebuddy-backend.onrender.com
```

### 3.4 Deploy
Click "Deploy" → Wait for completion

✅ Your frontend URL will be: `https://bytebuddy.vercel.app` (or custom)

---

## Step 4: Update Backend CORS (Important!)

After you have your Vercel frontend URL, update the backend CORS:

**backend/server.js:**
```javascript
app.use(cors({
  origin: ['https://bytebuddy.vercel.app', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

Then push to GitHub:
```bash
git add .
git commit -m "Update CORS for production"
git push
```

Render will auto-redeploy!

---

## Step 5: Verify Deployment

1. Visit your Vercel frontend URL
2. Try signing up
3. Send a message - should work with streaming response
4. Check MongoDB Atlas for new user data

---

## Troubleshooting

### Frontend not connecting to backend
- Check browser DevTools → Network tab
- Verify `REACT_APP_API_URL` is set in Vercel
- Ensure CORS is configured in backend

### Backend not responding
- Check Render logs in dashboard
- Verify environment variables are set
- Test with curl: `curl https://bytebuddy-backend.onrender.com/`

### Database connection error
- Verify `MONGODB_URI` is correct in Render
- Check MongoDB Atlas IP whitelist includes 0.0.0.0/0 (allow all)

### Groq API errors
- Verify `GROQ_API_KEY` is valid in Render
- Check if API key still has credits

---

## Performance Tips

- Render free tier sleeps after 15 min → Use paid tier for production ($7/month)
- Vercel is very fast and free-tier is generous
- MongoDB Atlas free tier is good for development

---

## Next Steps

1. **Custom Domain**: 
   - Vercel: Add in project settings
   - Render: Add custom domain

2. **GitHub Actions**: Set up CI/CD for auto-deployment

3. **Monitoring**: 
   - Render: Built-in monitoring
   - Vercel: Built-in analytics

---

## Quick Checklist ✓

- [ ] Repository pushed to GitHub
- [ ] Backend deployed on Render with env vars
- [ ] Frontend deployed on Vercel with `REACT_APP_API_URL`
- [ ] CORS updated in backend
- [ ] Backend redeployed
- [ ] Tested signup/login flow
- [ ] Tested chat with streaming
- [ ] MongoDB Atlas allows connections

🎉 **ByteBuddy is now live!**
