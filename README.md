# TaskFlow - Task Management Application

A full-stack Task Management Web Application built with Node.js, Express, MongoDB, and vanilla JavaScript. Features a modern, responsive UI with glassmorphism design.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🌟 Features

### Core Features
- ✅ **Create Tasks** - Add new tasks with title, description, and status
- ✅ **View Tasks** - Display all tasks in a beautiful card layout
- ✅ **Update Tasks** - Edit task details and change status
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Filter Tasks** - Filter by status (All, Pending, In Progress, Completed)
- ✅ **Persistent Storage** - Data saved in MongoDB database

### Bonus Features
- 🔐 **JWT Authentication** - User registration and login system
- 🎨 **Modern UI** - Glassmorphism design with animated backgrounds
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🔔 **Toast Notifications** - User feedback for all actions
- ⌨️ **Keyboard Shortcuts** - Ctrl+N to add task, Escape to close modal

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (JSON Web Tokens) |
| **Styling** | Custom CSS with CSS Variables |

## 📁 Project Structure

```
GlobalTrend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── taskController.js     # Task CRUD operations
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── models/
│   ├── Task.js               # Task schema
│   └── User.js               # User schema
├── public/
│   ├── css/
│   │   └── style.css         # Application styles
│   ├── js/
│   │   └── app.js            # Frontend JavaScript
│   └── index.html            # Main HTML page
├── routes/
│   ├── authRoutes.js         # Auth endpoints
│   └── taskRoutes.js         # Task endpoints
├── .env.example              # Environment template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
├── README.md                # Documentation
└── server.js                # Entry point
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local or Atlas) - [Download](https://www.mongodb.com/try/download/community)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/task-management-app.git
   cd GlobalTrend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy `.env.example` to `.env` and update values:
   ```bash
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=your_super_secret_key_here
   ```

4. **Start MongoDB**
   
   If using local MongoDB:
   ```bash
   mongod
   ```
   
   Or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

5. **Run the application**
   ```bash
   npm start
   ```

6. **Open in browser**
   ```
   http://localhost:5000
   ```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/tasks` | Get all tasks |
| `GET` | `/tasks?status={status}` | Get tasks filtered by status |
| `GET` | `/tasks/:id` | Get single task |
| `POST` | `/tasks` | Create new task |
| `PUT` | `/tasks/:id` | Update task |
| `DELETE` | `/tasks/:id` | Delete task |

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Register new user |
| `POST` | `/auth/login` | Login user |
| `GET` | `/auth/me` | Get current user (Protected) |

### Request/Response Examples

#### Create Task
```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Complete assignment",
  "description": "Finish the Global Trend internship task",
  "status": "in-progress"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete assignment",
    "description": "Finish the Global Trend internship task",
    "status": "in-progress",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Update Task Status
```http
PUT /api/tasks/65a1b2c3d4e5f6g7h8i9j0k1
Content-Type: application/json

{
  "status": "completed"
}
```

## 🎨 UI Features

- **Glassmorphism Design** - Modern frosted glass effect
- **Animated Background** - Floating gradient orbs
- **Responsive Layout** - Mobile-first approach
- **Smooth Animations** - Slide-in cards, hover effects
- **Dark Theme** - Easy on the eyes
- **Toast Notifications** - Success/error feedback

## 🔧 Development

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server |

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/taskmanager` |
| `JWT_SECRET` | JWT signing secret | - |

## 📝 Task Schema

```javascript
{
  title: {
    type: String,
    required: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 500
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🙏 Acknowledgments

Built for the **Global Trend Full Stack Development Internship** assessment.

---

**Made with ❤️ using Node.js, Express, MongoDB, and JavaScript**
"# TaskFlow" 
