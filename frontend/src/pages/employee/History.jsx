import { useEffect, useState } from "react";
import api from "../../services/api";

function History() {
  const [pointages, setPointages] = useState([]);
  const [searchDate, setSearchDate] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get(
        `/pointages/history/${user.id}`
      );

      setPointages(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredPointages =
    pointages.filter((pointage) => {

      if (!searchDate) {
        return true;
      }

      return pointage.pointed_at
        .substring(0, 10)
        .includes(searchDate);
    });

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <div>
          <h1>
            Historique des Pointages
          </h1>

          <p
            style={{
              color: "#6b7280",
            }}
          >
            Tous vos pointages enregistrés
          </p>
        </div>

        <input
          type="date"
          value={searchDate}
          onChange={(e) =>
            setSearchDate(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            border:
              "1px solid #d1d5db",
            borderRadius: "10px",
          }}
        />
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background:
                  "#f3f4f6",
              }}
            >
              <th style={thStyle}>
                Date
              </th>

              <th style={thStyle}>
                Heure
              </th>

              <th style={thStyle}>
                Type
              </th>

              <th style={thStyle}>
                Latitude
              </th>

              <th style={thStyle}>
                Longitude
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredPointages.map(
              (pointage) => (
                <tr
                  key={pointage.id}
                >
                  <td style={tdStyle}>
                    {new Date(
                      pointage.pointed_at
                    ).toLocaleDateString()}
                  </td>

                  <td style={tdStyle}>
                    {new Date(
                      pointage.pointed_at
                    ).toLocaleTimeString()}
                  </td>

                  <td style={tdStyle}>
                    <span
                      style={{
                        padding:
                          "6px 12px",
                        borderRadius:
                          "20px",
                        fontWeight:
                          "600",

                        backgroundColor:
                          pointage.type ===
                          "entree"
                            ? "#dcfce7"
                            : "#fee2e2",

                        color:
                          pointage.type ===
                          "entree"
                            ? "#166534"
                            : "#991b1b",
                      }}
                    >
                      {pointage.type ===
                      "entree"
                        ? "Entrée"
                        : "Sortie"}
                    </span>
                  </td>

                  <td style={tdStyle}>
                    {
                      pointage.latitude
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      pointage.longitude
                    }
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding: "15px",
  textAlign: "left",
};

const tdStyle = {
  padding: "15px",
  borderBottom:
    "1px solid #e5e7eb",
};

export default History;