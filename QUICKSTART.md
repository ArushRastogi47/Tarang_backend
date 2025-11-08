# 🚀 Quick Start Guide

Get your Tarang backend up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Connection (Get from MongoDB Atlas)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/tarang?retryWrites=true&w=majority

# Supabase (Get from your Supabase project settings)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-anon-key

# Cloudinary (Sign up at cloudinary.com - free tier available)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Server
PORT=5000
NODE_ENV=development
```

### Where to Get Credentials:

1. **MongoDB Atlas:**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Click "Connect" → "Connect your application"
   - Copy the connection string

2. **Supabase:**
   - Go to your Supabase project dashboard
   - Settings → API
   - Copy "Project URL" and "anon public" key

3. **Cloudinary:**
   - Sign up at [cloudinary.com](https://cloudinary.com)
   - Dashboard → Account Details
   - Copy Cloud Name, API Key, and API Secret

## Step 3: Run the Server

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: ...
🚀 Server running on port 5000
📍 Health check: http://localhost:5000/health
📊 API base URL: http://localhost:5000/api
```

## Step 4: Test the API

Open your browser or use curl:

```bash
# Health check
curl http://localhost:5000/health

# Get disaster news
curl http://localhost:5000/api/disaster-news

# Get statistics
curl http://localhost:5000/api/statistics
```

## Step 5: Seed Sample Data (Optional)

```bash
npm run seed
```

This creates 5 sample disaster reports for testing.

## ✅ You're Ready!

Your backend is now running! Check `API_EXAMPLES.md` for detailed API usage examples.

## 🔗 Next Steps

1. **Connect Flutter App:**
   - Update your Flutter app's API base URL to `http://localhost:5000/api`
   - Use the examples in `README.md` for Flutter integration

2. **Connect Officer Dashboard:**
   - Point your React dashboard to `http://localhost:5000/api`
   - Use `/api/reports` to fetch all reports
   - Use `/api/statistics` for dashboard analytics

3. **Deploy to Production:**
   - See deployment section in `README.md`
   - Recommended: Render or Railway for hosting
   - Use MongoDB Atlas for database
   - Use Cloudinary for images

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check your `MONGO_URI` is correct
- Whitelist your IP in MongoDB Atlas (or use `0.0.0.0/0` for development)
- Ensure your cluster is running

### Supabase Auth Error
- Verify `SUPABASE_URL` and `SUPABASE_KEY` are correct
- Check that your Supabase project is active

### Cloudinary Upload Error
- Verify all three Cloudinary credentials are set
- Check your Cloudinary account is active

### Port Already in Use
- Change `PORT` in `.env` to a different number (e.g., 5001)
- Or stop the process using port 5000

## 📚 Documentation

- `README.md` - Complete documentation
- `API_EXAMPLES.md` - API testing examples
- `QUICKSTART.md` - This file

---

**Need Help?** Check the main `README.md` for detailed information.

