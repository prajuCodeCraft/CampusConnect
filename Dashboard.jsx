
import { useState , useEffect } from 'react';
import StudentTable from '../components/StudentTable';
import StudentForm from '../components/StudentForm';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import {
  Users,
  Building2,
  CalendarCheck,
  Trophy,
  Search,
} from 'lucide-react';

function Dashboard() {
  const [students, setStudents] = useState(() => {
  const savedStudents = localStorage.getItem('campusconnect_students');

  return savedStudents
    ? JSON.parse(savedStudents)
    : [
        {
          id: 'CC1001',
          name: 'Aarav Sharma',
          email: 'aarav@gmail.com',
          phone: '9876543210',
          department: 'Computer Science',
          year: '3rd Year',
          status: 'Active',
        },
        {
          id: 'CC1002',
          name: 'Ananya Patil',
          email: 'ananya@gmail.com',
          phone: '9876543211',
          department: 'Information Technology',
          year: '2nd Year',
          status: 'Active',
        },
        {
          id: 'CC1003',
          name: 'Rohan Deshmukh',
          email: 'rohan@gmail.com',
          phone: '9876543212',
          department: 'Electronics',
          year: '4th Year',
          status: 'Pending',
        },
        {
          id: 'CC1004',
          name: 'Sneha Kulkarni',
          email: 'sneha@gmail.com',
          phone: '9876543213',
          department: 'Computer Science',
          year: '1st Year',
          status: 'Active',
        },
      ];
});

useEffect(() => {
  localStorage.setItem(
    'campusconnect_students',
    JSON.stringify(students)
  );
}, [students]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => {
      const maxId = prev.reduce((max, student) => {
        return Math.max(max, Number(student.id.replace('CC', '')) || 1000);
      }, 1000);

      return [
        { ...newStudent, id: `CC${maxId + 1}`, status: 'Active' },
        ...prev,
      ];
    });
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleUpdateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
    setEditingStudent(null);
    alert('Student details updated successfully!');
  };

  const handleDeleteStudent = (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student?');

    if (confirmDelete) {
      setStudents((prev) => prev.filter((student) => student.id !== id));

      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }
    }
  };

  const filteredStudents = students.filter((student) =>
    [
      student.name,
      student.email,
      student.id,
      student.department,
      student.year,
    ].some((value) =>
      value.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="app">
      <Sidebar />

      <div className="dashboard-main">
        <Navbar />

        <main className="dashboard-content">
          <div className="welcome-section">
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's what's happening on your campus.</p>
          </div>

          <div className="stats-grid">
            <StatCard title="Total Students" value={students.length} icon={<Users size={22} />} color="#3B82F6" description="Registered students" />
            <StatCard title="Departments" value="08" icon={<Building2 size={22} />} color="#8B5CF6" description="Active departments" />
            <StatCard title="Attendance" value="92%" icon={<CalendarCheck size={22} />} color="#10B981" description="Average attendance" />
            <StatCard title="Achievements" value="156" icon={<Trophy size={22} />} color="#F59E0B" description="Total achievements" />
          </div>

          <div className="student-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by name, email, ID or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <StudentTable
            students={filteredStudents}
            onEditStudent={handleEditStudent}
            onDeleteStudent={handleDeleteStudent}
          />

          <StudentForm
            onAddStudent={handleAddStudent}
            editingStudent={editingStudent}
            onUpdateStudent={handleUpdateStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
