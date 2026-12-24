
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Sun, Moon, ChevronDown, UserRound, CloudRain } from "lucide-react";

export default function Header({ darkMode, setDarkMode }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="dashboard-header">
      <h2>
        Travel Smarter, Travel <span>Safer</span>
      </h2>

      <div className="header-actions">
        <div className="weather-widget">
          <CloudRain size={25} color="#7397a0" />

          <div>
            <strong>Agartala</strong>
            <small>26°C · Heavy Rain</small>
          </div>
        </div>

        <button className="header-button" title="Notifications">
          <Bell size={18} />
        </button>

        <button
          className="header-button"
          title="Toggle theme"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="profile">
          <button
            className="profile-button"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <UserRound size={20} />
            <span>Iash Das</span>
            <ChevronDown size={14} />
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <button onClick={() => navigate("/dashboard/settings")}>
                My Profile
              </button>

              <button onClick={() => navigate("/login")}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
