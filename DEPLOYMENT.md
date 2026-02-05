# Deployment Guide for TaskFlow

## Option 1: Deploy to Render (Recommended - Free Tier)

### Step 1: Prepare for Deployment

1. **Update package.json** - Already configured with `npm start`

2. **Set up MongoDB Atlas** (Free Cloud Database)
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account and cluster
   - Get your connection string

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com) and create an account

2. Click **New > Web Service**

3. Connect your GitHub repository

4. Configure the service:
   - **Name**: `taskflow-app`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. Add **Environment Variables**:
   ```
   PORT=10000
   MONGODB_URI=mongodb+srv://your-atlas-connection-string
   JWT_SECRET=your-production-secret-key
   NODE_ENV=production
   ```

6. Click **Create Web Service**

Your app will be deployed at: `https://taskflow-app.onrender.com`

---

## Option 2: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Connect GitHub repository
3. Add MongoDB plugin or use Atlas connection string
4. Configure environment variables
5. Deploy!

---

## Option 3: Deploy to Vercel (Frontend) + Render (Backend)

For separate deployments, you can:
- Deploy the `public/` folder to Vercel
- Deploy the backend to Render
- Update the API_URL in `public/js/app.js`

---

## Environment Variables Required

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` or `10000` |
| `MONGODB_URI` | MongoDB connection | `mongodb+srv://user:pass@cluster.mongodb.net/taskmanager` |
| `JWT_SECRET` | JWT signing secret | `your-256-bit-secret` |
| `NODE_ENV` | Environment | `production` |

---

## MongoDB Atlas Setup

1. Create account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a **FREE** M0 cluster
3. Create database user with password
4. Whitelist IP: `0.0.0.0/0` (allow all for production)
5. Get connection string and replace `<password>` with your password

---

## Post-Deployment Checklist

- [ ] App is accessible at deployment URL
- [ ] Can create new tasks
- [ ] Can view, edit, delete tasks
- [ ] Data persists after refresh
- [ ] Authentication works (login/register)
