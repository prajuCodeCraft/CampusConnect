
import { useEffect, useState } from 'react';
import { UserPlus, Pencil, X } from 'lucide-react';

function StudentForm({ onAddStudent, editingStudent, onUpdateStudent, onCancelEdit }) {
  const emptyForm = {
    name: '',
    email: '',
    phone: '',
    department: '',
    year: '',
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || '',
        email: editingStudent.email || '',
        phone: editingStudent.phone || '',
        department: editingStudent.department || '',
        year: editingStudent.year || '',
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      onUpdateStudent({
        ...editingStudent,
        ...formData,
      });
    } else {
      onAddStudent({
        ...formData,
        status: 'Active',
      });
      alert('Student registered successfully!');
    }

    setFormData(emptyForm);
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    onCancelEdit();
  };

  return (
    <div className="registration-section">
      <div className="form-heading">
        {editingStudent ? <Pencil size={25} /> : <UserPlus size={25} />}
        <div>
          <h2>{editingStudent ? 'Edit Student Details' : 'Student Registration'}</h2>
          <p>{editingStudent ? 'Update student information' : 'Add a new student to CampusConnect'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Enter full name" pattern='[A-Za-z]{2,}' title='Enter a valid name' required />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" pattern="[0-9]{10}" title="Enter a valid 10-digit phone number" required />
          </div>

          <div className="form-group">
            <label>Department</label>
            <select name="department" value={formData.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Civil</option>
            </select>
          </div>

          <div className="form-group">
            <label>Academic Year</label>
            <select name="year" value={formData.year} onChange={handleChange} required>
              <option value="">Select Year</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>
          </div>
        </div>

        <div className="form-buttons">
          <button type="submit" className="register-btn">
            {editingStudent ? 'Update Student' : 'Register Student'}
          </button>

          {editingStudent && (
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              <X size={16} /> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
