import { useEffect, useState } from "react";
import api from "../../services/api";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function Dashboard() {
  const [stats, setStats] = useState({
    total_employees: 0,
    present_today: 0,
    absent_today: 0,
    pending_leaves: 0,
    pending_justifications: 0,
    active_employees: 0,
    pointed_today: 0,
    not_pointed_today: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get(
        "/dashboard/admin"
      );

      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const chartData = {
    labels: [
      "Pointés",
      "Non pointés",
    ],

    datasets: [
      {
        data: [
          stats.pointed_today || 0,
          stats.not_pointed_today || 0,
        ],

        backgroundColor: [
          "#22c55e",
          "#ef4444",
        ],

        borderWidth: 0,
      },
    ],
  };

  return (
    <div>
      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1>
          Dashboard Administrateur
        </h1>

        <p
          style={{
            color: "#6b7280",
          }}
        >
          Vue globale de l'entreprise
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
        <StatCard
          title="Total Employés"
          value={stats.total_employees}
          color="#0ea5e9"
        />

        <StatCard
          title="Présents Aujourd'hui"
          value={stats.present_today}
          color="#22c55e"
        />

        <StatCard
          title="Absents Aujourd'hui"
          value={stats.absent_today}
          color="#ef4444"
        />

        <StatCard
          title="Congés Demandés"
          value={stats.pending_leaves}
          color="#f59e0b"
        />

        <StatCard
          title="Justifications"
          value={
            stats.pending_justifications
          }
          color="#8b5cf6"
        />

        <StatCard
          title="Employés Actifs"
          value={stats.active_employees}
          color="#14b8a6"
        />
      </div>

      {/* GRAPHIQUE */}

      <div
        style={{
          marginTop: "30px",
          background: "white",
          borderRadius: "15px",
          padding: "25px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Pointage du Jour
        </h2>

        <div
          style={{
            width: "400px",
            margin: "0 auto",
          }}
        >
          <Doughnut
            data={chartData}
            options={{
              responsive: true,

              plugins: {
                legend: {
                  position:
                    "bottom",
                },
              },
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent:
              "center",
            gap: "40px",
            marginTop: "20px",
            fontWeight: "600",
          }}
        >
          <span
            style={{
              color: "#22c55e",
            }}
          >
            Pointés :
            {" "}
            {
              stats.pointed_today
            }
          </span>

          <span
            style={{
              color: "#ef4444",
            }}
          >
            Non pointés :
            {" "}
            {
              stats.not_pointed_today
            }
          </span>
        </div>
      </div>

      {/* RESUME */}

      <div
        style={{
          marginTop: "30px",
          background: "white",
          borderRadius: "15px",
          padding: "25px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Résumé du Jour
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <tbody>
            <tr>
              <td style={tdStyle}>
                Total Employés
              </td>

              <td style={tdStyle}>
                {
                  stats.total_employees
                }
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Présents
              </td>

              <td style={tdStyle}>
                {
                  stats.present_today
                }
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Absents
              </td>

              <td style={tdStyle}>
                {
                  stats.absent_today
                }
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Congés à traiter
              </td>

              <td style={tdStyle}>
                {
                  stats.pending_leaves
                }
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Justifications à traiter
              </td>

              <td style={tdStyle}>
                {
                  stats.pending_justifications
                }
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Employés actuellement présents
              </td>

              <td style={tdStyle}>
                {
                  stats.active_employees
                }
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "15px",
        padding: "25px",
        boxShadow:
          "0 2px 12px rgba(0,0,0,0.08)",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <p
        style={{
          color: "#6b7280",
          marginBottom: "10px",
          fontWeight: "600",
        }}
      >
        {title}
      </p>

      <h1
        style={{
          margin: 0,
          color: color,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

const tdStyle = {
  padding: "15px",
  borderBottom:
    "1px solid #e5e7eb",
};

export default Dashboard;