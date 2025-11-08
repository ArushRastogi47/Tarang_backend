# 🚨 Tarang Backend - Disaster Reporting and Alert Management System

A production-ready Node.js + Express backend for the **Tarang** Flutter app, providing APIs for disaster reporting, real-time news scraping, and officer dashboard data.

## 📋 Features

- ✅ **Supabase Authentication** - JWT token verification for secure API access
- ✅ **MongoDB Integration** - Store and manage disaster reports
- ✅ **Image Upload** - Cloudinary integration for report images
- ✅ **Web Scraping** - Real-time disaster news from NDTV, ReliefWeb, and India Today
- ✅ **RESTful APIs** - Complete CRUD operations for reports
- ✅ **Statistics Dashboard** - Analytics and insights for officers
- ✅ **Pagination** - Efficient data retrieval with pagination support
- ✅ **CORS Enabled** - Ready for Flutter and React frontends

## 🛠️ Technology Stack

- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database and ODM
- **Supabase** - Authentication
- **Cloudinary** - Image storage
- **Axios** + **Cheerio** - Web scraping
- **Multer** - File upload handling

## 📁 Project Structure

```
tarang-backend/
├── config/
│   ├── database.js          # MongoDB connection
│   └── supabase.js          # Supabase client & auth
├── controllers/
│   ├── reportController.js  # Report CRUD operations
│   ├── disasterNewsController.js  # News scraping
│   └── statisticsController.js    # Analytics
├── middleware/
│   ├── auth.js              # Supabase JWT verification
│   └── upload.js            # Multer configuration
├── models/
│   └── Report.js            # Mongoose schema
├── routes/
│   ├── reportRoutes.js      # Report endpoints
│   ├── disasterNewsRoutes.js # News endpoints
│   └── statisticsRoutes.js  # Statistics endpoints
├── utils/
│   ├── cloudinary.js        # Image upload utility
│   ├── scraper.js           # Web scraping logic
│   └── seed.js              # Database seeding
├── server.js                # Main server file
├── .env.example             # Environment variables template
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Supabase project
- Cloudinary account

### Installation

1. **Clone the repository** (or navigate to the project directory)

```bash
cd tarang-backend
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/tarang?retryWrites=true&w=majority
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-anon-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
PORT=5000
NODE_ENV=development
```

4. **Run the server**

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Seed Sample Data (Optional)

```bash
npm run seed
```

This will populate your database with sample disaster reports for testing.

## 📡 API Endpoints

### Health Check

```
GET /health
```

Returns server status and timestamp.

### Reports

#### Add New Report
```
POST /api/report
Authorization: Bearer <supabase-jwt-token>
Content-Type: multipart/form-data

Body:
- userId: string (auto-extracted from token)
- location: string
- coordinates: { lat: number, lng: number }
- problemType: string (Flood, Earthquake, Fire, Landslide, Cyclone, Drought, Other)
- description: string
- image: file (optional)
```

#### Get All Reports
```
GET /api/reports?page=1&limit=10&status=pending&problemType=Flood
```

Query Parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `status` - Filter by status (pending, in-progress, resolved)
- `problemType` - Filter by problem type

#### Get User Reports
```
GET /api/reports/:userId?page=1&limit=10
```

#### Get Single Report
```
GET /api/reports/single/:reportId
```

### Disaster News

#### Get Disaster News
```
GET /api/disaster-news?region=Uttar Pradesh
```

Query Parameters:
- `region` - Optional region filter (e.g., "Uttar Pradesh", "Assam")

Returns scraped news from:
- NDTV
- ReliefWeb
- India Today

### Statistics

#### Get Statistics
```
GET /api/statistics
```

Returns:
- Total reports
- Active disasters
- Recent reports (last 7 days)
- Most common problem type
- Status breakdown
- Problem type breakdown

## 🔐 Authentication

All report creation endpoints require Supabase JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-supabase-jwt-token>
```

The token is automatically validated using Supabase's `getUser()` method.

## 📸 Image Upload

Images are uploaded to Cloudinary with automatic optimization:
- Max file size: 5MB
- Formats: All image types
- Auto-resize: 1200x1200px max
- Quality: Auto-optimized

## 🌐 CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:3000` (React dashboard)
- `http://localhost:5173` (Vite dev server)
- `http://localhost:8080` (Flutter web)
- `http://localhost:5000` (Backend)

Update CORS origins in `server.js` for production.

## 🚢 Deployment

### Deploy to Render

1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Build command: `npm install`
4. Start command: `npm start`

### Deploy to Railway

1. Connect your repository to Railway
2. Add environment variables
3. Railway will auto-detect Node.js and deploy

### MongoDB Atlas Setup

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Add it to `.env` as `MONGO_URI`
4. Whitelist your IP address (or use `0.0.0.0/0` for all IPs in development)

### Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com) (free tier available)
2. Get your cloud name, API key, and API secret
3. Add them to `.env`

## 📱 Flutter Integration

### Example: Submit Report

```dart
import 'package:http/http.dart' as http;
import 'dart:io';

Future<void> submitReport({
  required String token,
  required String location,
  required double lat,
  required double lng,
  required String problemType,
  required String description,
  File? image,
}) async {
  var request = http.MultipartRequest(
    'POST',
    Uri.parse('https://your-backend-url.com/api/report'),
  );

  // Headers
  request.headers['Authorization'] = 'Bearer $token';

  // Fields
  request.fields['location'] = location;
  request.fields['coordinates[lat]'] = lat.toString();
  request.fields['coordinates[lng]'] = lng.toString();
  request.fields['problemType'] = problemType;
  request.fields['description'] = description;

  // Image
  if (image != null) {
    request.files.add(
      await http.MultipartFile.fromPath('image', image.path),
    );
  }

  var response = await request.send();
  var responseBody = await response.stream.bytesToString();
  print(responseBody);
}
```

### Example: Fetch Reports

```dart
Future<Map<String, dynamic>> fetchReports({
  int page = 1,
  int limit = 10,
}) async {
  final response = await http.get(
    Uri.parse(
      'https://your-backend-url.com/api/reports?page=$page&limit=$limit',
    ),
  );

  if (response.statusCode == 200) {
    return json.decode(response.body);
  } else {
    throw Exception('Failed to load reports');
  }
}
```

## 🧪 Testing

Test the API using tools like:
- **Postman**
- **Thunder Client** (VS Code extension)
- **curl**

Example curl command:

```bash
curl -X GET http://localhost:5000/api/reports
```

## 📝 Notes

- The web scraper may need adjustments if website structures change
- Cloudinary free tier includes 25GB storage and 25GB bandwidth
- MongoDB Atlas free tier includes 512MB storage
- Supabase free tier includes 50,000 monthly active users

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC

## 🆘 Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ for disaster management and public safety**

