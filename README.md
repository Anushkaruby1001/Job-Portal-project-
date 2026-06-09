# Job Portal Website

## Overview

The Job Portal Website is a full-stack web application that connects job seekers and recruiters on a single platform. Job seekers can search and apply for jobs, while recruiters can post job openings and manage applications efficiently.

This project was developed to provide a seamless recruitment experience with secure authentication, profile management, and job application tracking.

---

## Features

### For Job Seekers
- User Registration and Login
- Create and Update Profile
- Upload Resume
- Browse Available Jobs
- Search and Filter Jobs
- Apply for Jobs
- View Applied Jobs

### For Recruiters
- Recruiter Registration and Login
- Create Company Profiles
- Post New Jobs
- Update and Delete Job Posts
- View Applicants
- Manage Job Listings

### General Features
- Secure Authentication using JWT
- Role-Based Access Control
- Responsive User Interface
- Cloud-Based Image Uploads
- State Management using Redux

---

## Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router DOM
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JSON Web Token (JWT)
- Cookies

### Cloud Storage
- Cloudinary

---

## Project Structure
Job-Portal/
│
├── frontend/
│ ├── src/
│ ├── components/
│ ├── redux/
│ ├── pages/
│ └── utils/
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── utils/
│
└── README.md


---

## Installation

### Clone the Repository
```bash
git clone <repository-url>
cd Job-Portal
```

## Backend Setup
```bash
cd backend
npm install
```

- Create a .env file and add:
```bash
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

## Run Backend:
npm run dev

## Frontend Setup:
```bash
cd frontend
npm install
npm run dev
```

## User Roles
### Job Seeker
```bash
-Register/Login
-Update Profile
-Upload Resume
-Search Jobs
-Apply for Jobs
```
### Recruiter
```bash
-Register/Login
-Create Company
-Post Jobs
-Manage Jobs
-View Applicants
```

## Future Enhancements
```bash
-Email Notifications
-Interview Scheduling
-Resume Parsing
-Job Recommendations using AI
-Real-Time Chat between Recruiters and Candidates
```

## Learning Outcomes

### Through this project, I gained practical experience in:

```bash
-Full Stack Web Development
-REST API Development
-Authentication and Authorization
-State Management using Redux
-MongoDB Database Design
-Cloudinary Integration
-Frontend Routing and Protected Routes
```
## Screenshots

### Home Page

![Home Page](frontend/screenshots/home.png)

### Login Page

![Login Page](frontend/screenshots/login.png)

### Sign Up Page

![Sign Up Page](frontend/screenshots/signup.png)

# Author
## Anushka
### Bachelor of Science in Computer Science