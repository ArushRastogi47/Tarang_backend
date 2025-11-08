# 📡 API Testing Examples

Quick reference for testing the Tarang Backend API endpoints.

## 🔑 Authentication

All report creation endpoints require a Supabase JWT token in the Authorization header:

```
Authorization: Bearer <your-supabase-jwt-token>
```

## 📝 Report Endpoints

### 1. Add New Report (POST)

**Endpoint:** `POST /api/report`

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/report \
  -H "Authorization: Bearer YOUR_SUPABASE_TOKEN" \
  -F "location=Meerut, Uttar Pradesh" \
  -F "coordinates[lat]=28.983" \
  -F "coordinates[lng]=77.706" \
  -F "problemType=Flood" \
  -F "description=Water level rising in nearby colony" \
  -F "image=@/path/to/image.jpg"
```

**JavaScript/Fetch Example:**
```javascript
const formData = new FormData();
formData.append('location', 'Meerut, Uttar Pradesh');
formData.append('coordinates[lat]', '28.983');
formData.append('coordinates[lng]', '77.706');
formData.append('problemType', 'Flood');
formData.append('description', 'Water level rising in nearby colony');
formData.append('image', imageFile); // File object

const response = await fetch('http://localhost:5000/api/report', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${supabaseToken}`
  },
  body: formData
});

const data = await response.json();
console.log(data);
```

### 2. Get All Reports (GET)

**Endpoint:** `GET /api/reports`

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `status` - Filter by status: `pending`, `in-progress`, `resolved`
- `problemType` - Filter by type: `Flood`, `Earthquake`, `Fire`, etc.

**cURL Example:**
```bash
# Get all reports
curl http://localhost:5000/api/reports

# Get reports with pagination
curl "http://localhost:5000/api/reports?page=1&limit=5"

# Filter by status
curl "http://localhost:5000/api/reports?status=pending"

# Filter by problem type
curl "http://localhost:5000/api/reports?problemType=Flood"

# Combined filters
curl "http://localhost:5000/api/reports?page=1&limit=10&status=in-progress&problemType=Flood"
```

**JavaScript/Fetch Example:**
```javascript
const response = await fetch('http://localhost:5000/api/reports?page=1&limit=10');
const data = await response.json();
console.log(data);
```

### 3. Get User Reports (GET)

**Endpoint:** `GET /api/reports/:userId`

**cURL Example:**
```bash
curl "http://localhost:5000/api/reports/sample-user-1?page=1&limit=10"
```

**JavaScript/Fetch Example:**
```javascript
const userId = 'sample-user-1';
const response = await fetch(`http://localhost:5000/api/reports/${userId}`);
const data = await response.json();
console.log(data);
```

### 4. Get Single Report (GET)

**Endpoint:** `GET /api/reports/single/:reportId`

**cURL Example:**
```bash
curl http://localhost:5000/api/reports/single/REPORT_ID_HERE
```

## 📰 Disaster News Endpoints

### Get Disaster News (GET)

**Endpoint:** `GET /api/disaster-news`

**Query Parameters:**
- `region` - Optional region filter (e.g., "Uttar Pradesh", "Assam")

**cURL Example:**
```bash
# Get all disaster news
curl http://localhost:5000/api/disaster-news

# Filter by region
curl "http://localhost:5000/api/disaster-news?region=Uttar Pradesh"
```

**JavaScript/Fetch Example:**
```javascript
// Get all news
const response = await fetch('http://localhost:5000/api/disaster-news');
const data = await response.json();
console.log(data);

// Filter by region
const response2 = await fetch('http://localhost:5000/api/disaster-news?region=Assam');
const data2 = await response2.json();
console.log(data2);
```

## 📊 Statistics Endpoint

### Get Statistics (GET)

**Endpoint:** `GET /api/statistics`

**cURL Example:**
```bash
curl http://localhost:5000/api/statistics
```

**JavaScript/Fetch Example:**
```javascript
const response = await fetch('http://localhost:5000/api/statistics');
const data = await response.json();
console.log(data);
```

**Response Example:**
```json
{
  "success": true,
  "data": {
    "totalReports": 150,
    "activeDisasters": 45,
    "recentReports": 23,
    "mostCommonProblemType": {
      "type": "Flood",
      "count": 67
    },
    "statusBreakdown": {
      "pending": 30,
      "in-progress": 15,
      "resolved": 105
    },
    "problemTypeBreakdown": [
      { "type": "Flood", "count": 67 },
      { "type": "Fire", "count": 34 },
      { "type": "Earthquake", "count": 23 }
    ]
  }
}
```

## 🏥 Health Check

**Endpoint:** `GET /health`

**cURL Example:**
```bash
curl http://localhost:5000/health
```

**Response:**
```json
{
  "success": true,
  "message": "Tarang Backend API is running!",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🧪 Testing with Postman

1. **Import Collection:**
   - Create a new collection in Postman
   - Add all endpoints with proper headers

2. **Set Environment Variables:**
   - `base_url`: `http://localhost:5000`
   - `supabase_token`: Your Supabase JWT token

3. **Test Flow:**
   - First, test `/health` to verify server is running
   - Test `/api/disaster-news` (no auth required)
   - Test `/api/statistics` (no auth required)
   - Test `/api/reports` (no auth required)
   - Test `/api/report` POST (requires auth token)

## ⚠️ Common Issues

### 401 Unauthorized
- Check if Supabase token is valid
- Ensure token is in format: `Bearer <token>`
- Verify token hasn't expired

### 400 Bad Request
- Check all required fields are present
- Verify data types (coordinates must be numbers)
- Check image file size (max 5MB)

### 500 Internal Server Error
- Check MongoDB connection
- Verify Cloudinary credentials
- Check server logs for detailed error

## 📱 Flutter Integration Example

See `README.md` for complete Flutter integration examples.

