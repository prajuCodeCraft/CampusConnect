
import { Search, Bell, ChevronDown } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">

      <div className="search-box">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search students, skills..."
        />
      </div>

      <div className="navbar-right">

        <button className="notification-btn">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">
            P
          </div>

          <div className="profile-info">
            <h4>Prajakta</h4>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} />
        </div>

      </div>

    </header>
  );
}

export default Navbar;
