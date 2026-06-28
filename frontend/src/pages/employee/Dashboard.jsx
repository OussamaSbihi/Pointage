import { useEffect, useState } from "react";
import api from "../../services/api";

import {
  FaUserCheck,
  FaBuilding,
  FaClock,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaUserTimes,
} from "react-icons/fa";


function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [stats, setStats] =
    useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get(
        `/dashboard/employee/${user.id}`
      );

      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!stats) {
    return (
      <h2>
        Chargement...
      </h2>
    );
  }

  return (
    <div>
      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1>
          Tableau de Bord Employé
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginTop: "5px",
          }}
        >
          Aperçu de votre activité
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <Card
          title="Présent Aujourd'hui"
          value={
            stats.present_today
              ? "Oui"
              : "Non"
          }
          icon={<FaUserCheck />}
          color="#22c55e"
        />

        <Card
          title="Dans l'Entreprise"
          value={
            stats.currently_inside
              ? "Oui"
              : "Non"
          }
          icon={<FaBuilding />}
          color="#0ea5e9"
        />

        <Card
          title="Heures Aujourd'hui"
          value={
            stats.worked_today
          }
          icon={<FaClock />}
          color="#6366f1"
        />

        <Card
          title="Heures Manquantes"
          value={
            stats.missing_today
          }
          icon={
            <FaExclamationTriangle />
          }
          color="#f59e0b"
        />

        <Card
          title="Solde Congés"
          value={
            stats.leave_balance
          }
          icon={
            <FaCalendarAlt />
          }
          color="#14b8a6"
        />

        <Card
          title="Total Absences"
          value={
            stats.total_absences
          }
          icon={<FaUserTimes />}
          color="#ef4444"
        />
      </div>
    </div>
  );
}

function Card({
  title,
  value,
  icon,
  color,
}) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "18px",
        padding: "25px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)",
        borderLeft:
          `6px solid ${color}`,
        transition: "0.3s",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              color: "#6b7280",
              margin: 0,
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            {title}
          </p>

          <h1
            style={{
              marginTop: "12px",
              marginBottom: 0,
              color: "#111827",
              fontSize: "32px",
            }}
          >
            {value}
          </h1>
        </div>

        <div
          style={{
            fontSize: "34px",
            color,
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;