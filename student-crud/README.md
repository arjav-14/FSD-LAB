# Student Registration System - MERN CRUD Application

A complete MERN stack CRUD web application for managing student records.

## Tech Stack

- **MongoDB** - Database
- **Express.js** - Backend Framework
- **React.js** - Frontend Framework
- **Node.js** - Runtime Environment
- **Fetch API** - Frontend-Backend Communication

## Features

- ✅ Insert Student Record
- ✅ Delete Student Record (by Roll No)
- ✅ Update Student Contact (by Roll No)
- ✅ Display All Student Records
- ✅ Auto-refresh after CRUD operations
- ✅ Responsive Design
- ✅ Clean UI Layout

## Project Structure

```
student-crud/
│
├── backend/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── App.css
│       └── index.js
│
└── README.md
```

## Student Schema

```javascript
{
    firstName: String,
    lastName: String,
    rollNo: String (unique),
    password: String,
    contact: String
}
```

## REST APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/addStudent` | Insert new student record |
| GET | `/students` | Get all student records |
| DELETE | `/deleteStudent/:rollNo` | Delete student by roll number |
| PUT | `/updateStudent/:rollNo` | Update student contact by roll number |

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed and running)
- npm or yarn

### 1. Clone/Download the Project

Navigate to the `student-crud` directory.

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
node server.js
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will run on `http://localhost:3000`

### 4. MongoDB Setup

Make sure MongoDB is running on your system. The application connects to:
```
mongodb://localhost:27017/fsdass6/
```

## Usage Instructions

### 1. Start MongoDB
```bash
# On Windows
mongod

# On macOS/Linux
sudo mongod
```

### 2. Start Backend Server
```bash
cd backend
npm install
node server.js
```
Server will start on port 5000.

### 3. Start Frontend Application
```bash
cd frontend
npm install
npm start
```
Application will open in browser at `http://localhost:3000`

## How to Use the Application

### Adding a Student
1. Fill in the "Add New Student" form with:
   - First Name
   - Last Name
   - Roll No (must be unique)
   - Password
   - Contact Number
2. Click "Add Student" button
3. Success message will appear and table will refresh

### Updating Student Contact
1. Use the "Update Student Contact" form:
   - Enter Roll No of existing student
   - Enter new Contact Number
2. Click "Update Contact" button
3. Or click the "Update" button in the table to auto-fill the form

### Deleting a Student
1. Click the "Delete" button in the Actions column of the student table
2. Confirm the deletion in the popup dialog
3. Student will be removed and table will refresh

### Viewing Students
- All student records are displayed in a table format
- Table shows: First Name, Last Name, Roll No, Contact, and Actions
- Students are sorted by Roll No in ascending order

## Features Implemented

- ✅ Complete CRUD operations
- ✅ Form validation
- ✅ Error handling
- ✅ Success/error messages
- ✅ Responsive design for mobile devices
- ✅ Auto-refresh after operations
- ✅ Unique roll number validation
- ✅ Confirmation dialog for delete operations
- ✅ Clean and modern UI

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Make sure MongoDB is running
   - Check the connection string in `backend/server.js`

2. **Port Already in Use**
   - Change the PORT in `backend/server.js` or kill the process using the port

3. **CORS Issues**
   - CORS is already configured in the backend
   - Make sure backend is running on port 5000

4. **Frontend Not Loading**
   - Check if all dependencies are installed
   - Ensure React development server is running

### Development Tips

- Use `npm run dev` in backend for auto-restart with nodemon
- Check browser console for frontend errors
- Check terminal for backend errors
- Use MongoDB Compass to view database contents

## Author

FSD Laboratory 07 Assignment

## License

MIT License
