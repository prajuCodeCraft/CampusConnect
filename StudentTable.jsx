
import { Mail, Pencil, Trash2 } from 'lucide-react';

function StudentTable({ students, onEditStudent, onDeleteStudent }) {
  return (
    <div className="student-section">
      <div className="section-header">
        <div>
          <h2>Student Registrations</h2>
          <p>Manage your CampusConnect students</p>
        </div>
        <span>{students.length} Students</span>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Student ID</th>
              <th>Department</th>
              <th>Year</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '25px' }}>
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-name">
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{student.name}</strong>
                        <span><Mail size={12} /> {student.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{student.id}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>
                    <span className={`status ${student.status.toLowerCase()}`}>
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        className="view-btn"
                        title="Edit student"
                        onClick={() => onEditStudent(student)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="delete-btn"
                        title="Delete student"
                        onClick={() => onDeleteStudent(student.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
