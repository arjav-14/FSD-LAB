const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/fsdass6/', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// Student Schema
const studentSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    rollNo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    contact: {
        type: String,
        required: true,
        trim: true
    }
});

const Student = mongoose.model('Student', studentSchema);

// REST APIs

// POST /addStudent - Insert Student Record
app.post('/addStudent', async (req, res) => {
    try {
        const { firstName, lastName, rollNo, password, contact } = req.body;
        
        // Check if student with same rollNo already exists
        const existingStudent = await Student.findOne({ rollNo });
        if (existingStudent) {
            return res.status(400).json({ message: 'Student with this Roll No already exists' });
        }

        const newStudent = new Student({
            firstName,
            lastName,
            rollNo,
            password,
            contact
        });

        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ message: 'Error adding student', error: error.message });
    }
});

// GET /students - Display All Student Records
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find().sort({ rollNo: 1 });
        res.status(200).json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ message: 'Error fetching students', error: error.message });
    }
});

// DELETE /deleteStudent/:rollNo - Delete Student Record
app.delete('/deleteStudent/:rollNo', async (req, res) => {
    try {
        const { rollNo } = req.params;
        
        const deletedStudent = await Student.findOneAndDelete({ rollNo });
        
        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({ message: 'Student deleted successfully', deletedStudent });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ message: 'Error deleting student', error: error.message });
    }
});

// PUT /updateStudent/:rollNo - Update Student Contact Number
app.put('/updateStudent/:rollNo', async (req, res) => {
    try {
        const { rollNo } = req.params;
        const { contact } = req.body;
        
        if (!contact) {
            return res.status(400).json({ message: 'Contact number is required' });
        }

        const updatedStudent = await Student.findOneAndUpdate(
            { rollNo },
            { contact },
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({ message: 'Student contact updated successfully', updatedStudent });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ message: 'Error updating student', error: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
