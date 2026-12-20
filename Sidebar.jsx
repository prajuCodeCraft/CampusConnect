
import {
  LayoutDashboard,
  Users,
  Brain,
  Trophy,
  Settings,
  GraduationCap
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        <GraduationCap size={30} />
        <h2>CampusConnect</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        <a href="#" className="nav-link active">
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a href="#" className="nav-link">
          <Users size={20} />
          Students
        </a>

        <a href="#" className="nav-link">
          <Brain size={20} />
          Skill Explorer
        </a>

        <a href="#" className="nav-link">
          <Trophy size={20} />
          Achievements
        </a>

        <a href="#" className="nav-link">
          <Settings size={20} />
          Settings
        </a>
      </nav>

      <div className="sidebar-footer">
        <p>Smart Campus Management</p>
        <span>Version 1.0.0</span>
      </div>

    </aside>
  );
}

export default Sidebar;
