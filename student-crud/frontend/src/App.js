import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    rollNo: '',
    password: '',
    contact: ''
  });
  const [updateData, setUpdateData] = useState({
    rollNo: '',
    contact: ''
  });
  const [message, setMessage] = useState('');

  // Fetch all students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
      setMessage('Error fetching students');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/addStudent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Student added successfully!');
        setFormData({
          firstName: '',
          lastName: '',
          rollNo: '',
          password: '',
          contact: ''
        });
        fetchStudents(); // Refresh the student list
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || 'Error adding student');
      }
    } catch (error) {
      console.error('Error adding student:', error);
      setMessage('Error adding student');
    }
  };

  const handleDelete = async (rollNo) => {
    if (window.confirm(`Are you sure you want to delete student with Roll No: ${rollNo}?`)) {
      try {
        const response = await fetch(`http://localhost:5000/deleteStudent/${rollNo}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setMessage('Student deleted successfully!');
          fetchStudents(); // Refresh the student list
        } else {
          const errorData = await response.json();
          setMessage(errorData.message || 'Error deleting student');
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        setMessage('Error deleting student');
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/updateStudent/${updateData.rollNo}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ contact: updateData.contact }),
      });

      if (response.ok) {
        setMessage('Student contact updated successfully!');
        setUpdateData({
          rollNo: '',
          contact: ''
        });
        fetchStudents(); // Refresh the student list
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || 'Error updating student');
      }
    } catch (error) {
      console.error('Error updating student:', error);
      setMessage('Error updating student');
    }
  };

  const setUpdateForm = (rollNo, currentContact) => {
    setUpdateData({
      rollNo: rollNo,
      contact: currentContact
    });
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Student Registration System</h1>
        
        {message && (
          <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        {/* Add Student Form */}
        <div className="form-section">
          <h2>Add New Student</h2>
          <form onSubmit={handleSubmit} className="student-form">
            <div className="form-row">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                name="rollNo"
                placeholder="Roll No"
                value={formData.rollNo}
                onChange={handleInputChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                name="contact"
                placeholder="Contact Number"
                value={formData.contact}
                onChange={handleInputChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">Add Student</button>
          </form>
        </div>

        {/* Update Student Form */}
        <div className="form-section">
          <h2>Update Student Contact</h2>
          <form onSubmit={handleUpdate} className="student-form">
            <div className="form-row">
              <input
                type="text"
                name="rollNo"
                placeholder="Roll No"
                value={updateData.rollNo}
                onChange={handleUpdateChange}
                required
              />
              <input
                type="text"
                name="contact"
                placeholder="New Contact Number"
                value={updateData.contact}
                onChange={handleUpdateChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-warning">Update Contact</button>
          </form>
        </div>

        {/* Students Table */}
        <div className="table-section">
          <h2>Student Records</h2>
          {students.length === 0 ? (
            <p>No students found. Add a new student to get started.</p>
          ) : (
            <table className="students-table">
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Roll No</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.firstName}</td>
                    <td>{student.lastName}</td>
                    <td>{student.rollNo}</td>
                    <td>{student.contact}</td>
                    <td>
                      <button 
                        onClick={() => setUpdateForm(student.rollNo, student.contact)}
                        className="btn btn-update"
                      >
                        Update
                      </button>
                      <button 
                        onClick={() => handleDelete(student.rollNo)}
                        className="btn btn-delete"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
