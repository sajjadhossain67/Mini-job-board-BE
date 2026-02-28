# Mini Job Board API

A RESTful backend service that allows users to browse job listings, view job details, and submit job applications. It also provides a basic admin interface to manage job postings.

## 🚀 Features

- Browse job listings with search and filter capabilities
- View detailed job information
- Submit job applications
- Admin job management (create and delete jobs)
- Input validation and error handling
- MongoDB database integration

## 🛠️ Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Validation:** express-validator
- **Other:** CORS, Morgan (logging), dotenv

## 📁 Project Structure

```
Backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── controllers/
│   │   ├── jobController.js     # Job-related logic
│   │   └── applicationController.js  # Application logic
│   ├── models/
│   │   ├── Job.js               # Job schema
│   │   └── Application.js       # Application schema
│   ├── routes/
│   │   ├── jobRoutes.js         # Job endpoints
│   │   └── applicationRoutes.js # Application endpoints
│   ├── middleware/
│   │   └── validation.js        # Input validation
│   ├── utils/
│   │   └── helpers.js           # Helper functions
│   └── server.js                # Main entry point
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 📦 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas account)
- npm or yarn

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone <repository_url>
   cd Backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration:

   ```env
   PORT=5000
   NODE_ENV=development
   DATABASE_URL=mongodb://localhost:27017/mini-job-board
   ```

4. **Start the server**

   For development with auto-reload:

   ```bash
   npm run dev
   ```

   For production:

   ```bash
   npm start
   ```

5. **Verify the server is running**

   Open your browser or API client and navigate to:

   ```
   http://localhost:5000
   ```

## 🔌 API Endpoints

### Base URL

```
http://localhost:5000/api
```

### Jobs Endpoints

#### 1. Get All Jobs

```http
GET /api/jobs
```

**Query Parameters:**

- `search` (optional) - Search by job title or company name
- `location` (optional) - Filter by location
- `category` (optional) - Filter by category

**Example Request:**

```bash
GET /api/jobs?search=developer&location=Dhaka&category=Engineering
```

**Response:**

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Frontend Developer",
      "company": "Tech Company",
      "location": "Dhaka",
      "category": "Engineering",
      "description": "React developer required",
      "created_at": "2026-02-20T10:30:00.000Z"
    }
  ]
}
```

#### 2. Get Job by ID

```http
GET /api/jobs/:id
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Frontend Developer",
    "company": "Tech Company",
    "location": "Dhaka",
    "category": "Engineering",
    "description": "React developer required",
    "created_at": "2026-02-20T10:30:00.000Z"
  }
}
```

#### 3. Create Job (Admin)

```http
POST /api/jobs
```

**Request Body:**

```json
{
  "title": "Backend Developer",
  "company": "Startup Inc",
  "location": "Remote",
  "category": "Engineering",
  "description": "Node.js developer required with 2+ years experience"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "title": "Backend Developer",
    "company": "Startup Inc",
    "location": "Remote",
    "category": "Engineering",
    "description": "Node.js developer required with 2+ years experience",
    "created_at": "2026-03-01T10:30:00.000Z"
  }
}
```

#### 4. Delete Job (Admin)

```http
DELETE /api/jobs/:id
```

**Response:**

```json
{
  "success": true,
  "message": "Job deleted successfully"
}
```

### Applications Endpoints

#### 1. Submit Application

```http
POST /api/applications
```

**Request Body:**

```json
{
  "job_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "resume_link": "https://resume-link.com/resume.pdf",
  "cover_note": "I am interested in this position."
}
```

**Response:**

```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "id": "507f1f77bcf86cd799439013",
    "job_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "resume_link": "https://resume-link.com/resume.pdf",
    "cover_note": "I am interested in this position.",
    "created_at": "2026-03-01T11:30:00.000Z"
  }
}
```

#### 2. Get All Applications (Admin)

```http
GET /api/applications
```

**Query Parameters:**

- `job_id` (optional) - Filter applications by job ID

**Response:**

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "507f1f77bcf86cd799439013",
      "job_id": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Frontend Developer",
        "company": "Tech Company"
      },
      "name": "John Doe",
      "email": "john@example.com",
      "resume_link": "https://resume-link.com/resume.pdf",
      "cover_note": "I am interested in this position.",
      "created_at": "2026-03-01T11:30:00.000Z"
    }
  ]
}
```

## ✅ Validation Rules

### Job Validation

- `title`: Required, 3-100 characters
- `company`: Required, 2-100 characters
- `location`: Required, 2-100 characters
- `category`: Required, 2-50 characters
- `description`: Required, minimum 10 characters

### Application Validation

- `job_id`: Required, valid MongoDB ObjectId
- `name`: Required, 2-100 characters
- `email`: Required, valid email format
- `resume_link`: Required, valid URL
- `cover_note`: Optional, maximum 1000 characters

## 🛡️ Error Handling

All endpoints return standardized error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## 📊 Database Models

### Job Model

```javascript
{
  title: String (required),
  company: String (required),
  location: String (required),
  category: String (required),
  description: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Application Model

```javascript
{
  job_id: ObjectId (required, ref: 'Job'),
  name: String (required),
  email: String (required),
  resume_link: String (required),
  cover_note: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Features

- Input validation on all endpoints
- Email format validation
- URL validation for resume links
- MongoDB injection prevention
- CORS enabled
- Error message sanitization

## 🚀 Future Enhancements

- [ ] Authentication and authorization (JWT)
- [ ] Admin authentication middleware
- [ ] Pagination for job listings
- [ ] Resume file upload functionality
- [ ] Email notifications
- [ ] Job bookmarking
- [ ] Application status tracking
- [ ] Rate limiting
- [ ] Search with advanced filters
- [ ] Job expiration dates

## 🧪 Testing

To test the API, you can use:

- **Postman** or **Insomnia** for API testing
- **cURL** for command-line testing
- **Thunder Client** (VS Code extension)

Example cURL request:

```bash
curl -X GET http://localhost:5000/api/jobs
```

## 📝 License

ISC

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Made with ❤️ using Node.js and Express**
