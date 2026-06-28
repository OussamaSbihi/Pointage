import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

import {
  FaChartBar,
  FaUsers,
  FaUserTimes,
  FaCalendarAlt,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function AdminLayout() {
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
      else setSidebarOpen(true);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      {/* Mobile backdrop */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 25,
          }}
        />
      )}

      {/* Sidebar */}

      <aside
        style={{
          width: "250px",
          backgroundColor: "#1e293b",
          padding: "0",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          left: isMobile ? (sidebarOpen ? 0 : "-250px") : 0,
          height: "100vh",
          overflow: "auto",
          zIndex: 30,
          boxSizing: "border-box",
          boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
          transition: "left 0.28s ease",
        }}
      >
        {/* User Info */}
        <div
          style={{
            padding: "20px 20px 16px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <FaUserCircle style={{ fontSize: "32px", color: "#94a3b8" }} />
          <div>
            <div
              style={{
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: "500",
              }}
            >
              Administrateur
            </div>
            <div
              style={{
                color: "#94a3b8",
                fontSize: "11px",
              }}
            >
              admin@pointage.com
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "16px 12px",
            flex: 1,
          }}
        >
          <Link
            to="/admin"
            style={{
              ...linkStyle,
              color: "#94a3b8",
            }}
          >
            <FaChartBar style={{ fontSize: "18px", color: "#64748b" }} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/admin/employees"
            style={{
              ...linkStyle,
              color: "#94a3b8",
            }}
          >
            <FaUsers style={{ fontSize: "18px", color: "#64748b" }} />
            <span>Employés</span>
          </Link>

          <Link
            to="/admin/absences"
            style={{
              ...linkStyle,
              color: "#94a3b8",
            }}
          >
            <FaUserTimes style={{ fontSize: "18px", color: "#64748b" }} />
            <span>Absences</span>
          </Link>

          <Link
            to="/admin/leaves"
            style={{
              ...linkStyle,
              color: "#94a3b8",
            }}
          >
            <FaCalendarAlt style={{ fontSize: "18px", color: "#64748b" }} />
            <span>Congés</span>
          </Link>

          <Link
            to="/admin/reports"
            style={{
              ...linkStyle,
              color: "#94a3b8",
            }}
          >
            <FaFileAlt style={{ fontSize: "18px", color: "#64748b" }} />
            <span>Rapports</span>
          </Link>

          <Link
            to="/admin/settings"
            style={{
              ...linkStyle,
              color: "#94a3b8",
            }}
          >
            <FaCog style={{ fontSize: "18px", color: "#64748b" }} />
            <span>Paramètres</span>
          </Link>
        </nav>

        {/* Logout */}
        <div
          style={{
            padding: "12px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <button
            onClick={logout}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              backgroundColor: "transparent",
              color: "#94a3b8",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px",
              padding: "10px",
              cursor: "pointer",
              fontWeight: "500",
              width: "100%",
              fontSize: "13px",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.15)";
              e.currentTarget.style.color = "#f87171";
              e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#94a3b8";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            <FaSignOutAlt style={{ fontSize: "14px" }} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Content */}
      <main
        style={{
          flex: 1,
          padding: "24px",
          marginLeft: isMobile ? 0 : "250px",
          backgroundColor: "#f0f2f5",
          minHeight: "100vh",
          transition: "margin-left 0.28s ease",
        }}
      >
        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              position: "fixed",
              top: "16px",
              left: "12px",
              zIndex: 40,
              backgroundColor: "#1e293b",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "8px 10px",
              cursor: "pointer",
              fontSize: "18px",
            }}
            aria-label={sidebarOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        )}

        <Outlet />
      </main>
    </div>
  );
}

const linkStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  textDecoration: "none",
  padding: "14px 18px",
  borderRadius: "12px",
  fontWeight: "600",
  fontSize: "14px",
  transition: "all 0.2s ease",
  position: "relative",
};

// Add active state styles via JavaScript
const linkStyleActive = {
  ...linkStyle,
  backgroundColor: "rgba(59, 130, 246, 0.15)",
  color: "#60a5fa",
};

// You can use this in your links for active state
// Example: style={location.pathname === '/admin' ? {...linkStyle, ...linkStyleActive} : linkStyle}

export default AdminLayout;