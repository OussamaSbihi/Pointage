import { useEffect, useState } from "react";
import api from "../../services/api";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Leaves.css";

function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [type, setType] = useState("annuel");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const formatLocalDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await api.get(
        `/conges/employee/${user.id}`
      );

      setLeaves(response.data);
    } catch (error) {
      console.error(error);
    }
  };
   const [selectedDate, setSelectedDate] =
  useState(new Date());

const approvedLeaves =
  leaves.filter(
    (leave) =>
      leave.statut === "valide"
  );

  const createLeave = async (e) => {
    e.preventDefault();

    const today = formatLocalDate(new Date());

    if (dateDebut < today) {
      alert(
        "Impossible de demander un congé dans une date passée"
      );
      return;
    }

    if (dateFin < dateDebut) {
      alert(
        "La date de fin doit être supérieure à la date de début"
      );
      return;
    }

    try {
      await api.post("/conges", {
        user_id: user.id,
        date_debut: dateDebut,
        date_fin: dateFin,
        type,
      });

      alert(
        "Demande envoyée avec succès"
      );

      setDateDebut("");
      setDateFin("");
      setType("annuel");

      fetchLeaves();
    } catch (error) {

      if (
        error.response?.data?.message
      ) {
        alert(
          error.response.data.message
        );
      }

      console.error(error);
    }
  };

  return (
    <div>
      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <h1>Mes Congés</h1>

        <p
          style={{
            color: "#6b7280",
          }}
        >
          Gérer vos demandes de congé
        </p>
      </div>

      {/* Formulaire */}

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          padding: "25px",
          marginBottom: "25px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h3
          style={{
            marginBottom: "20px",
          }}
        >
          Nouvelle Demande
        </h3>

        <form onSubmit={createLeave}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "15px",
            }}
          >
            <div>
              <label
                style={labelStyle}
              >
                Date début
              </label>

              <input
                type="date"
                min={formatLocalDate(new Date())}
                value={dateDebut}
                onChange={(e) =>
                  setDateDebut(
                    e.target.value
                  )
                }
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={labelStyle}
              >
                Date fin
              </label>

              <input
                type="date"
                min={
                  dateDebut ||
                  formatLocalDate(new Date())
                }
                value={dateFin}
                onChange={(e) =>
                  setDateFin(
                    e.target.value
                  )
                }
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={labelStyle}
              >
                Type
              </label>

              <select
                value={type}
                onChange={(e) =>
                  setType(
                    e.target.value
                  )
                }
                style={inputStyle}
              >
                <option value="annuel">
                  Annuel
                </option>

                <option value="maladie">
                  Maladie
                </option>

                <option value="exceptionnel">
                  Exceptionnel
                </option>

                <option value="maternite">
                  Maternité
                </option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            style={{
              marginTop: "20px",
              background:
                "#0ea5e9",
              color: "white",
              border: "none",
              padding:
                "12px 20px",
              borderRadius:
                "10px",
              cursor: "pointer",
              fontWeight:
                "600",
            }}
          >
            Demander un congé
          </button>
        </form>
      </div>
   {/* Calendrier des congés validés */}

<div
  style={{
    background: "white",
    borderRadius: "15px",
    padding: "25px",
    marginBottom: "25px",
    boxShadow:
      "0 2px 12px rgba(0,0,0,0.08)",
  }}
>
  <h3
    style={{
      marginBottom: "20px",
    }}
  >
    Calendrier des congés validés
  </h3>

  <Calendar
    className="custom-calendar"
    value={selectedDate}
    onChange={setSelectedDate}
    tileClassName={({ date }) => {
      const currentDate = formatLocalDate(date);

      const isLeave = approvedLeaves.some(
        (leave) =>
          currentDate >= leave.date_debut &&
          currentDate <= leave.date_fin
      );

      return isLeave ? "leave-day" : null;
    }}
  />
</div>
      {/* Tableau */}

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
                Type
              </th>

              <th style={thStyle}>
                Début
              </th>

              <th style={thStyle}>
                Fin
              </th>

              <th style={thStyle}>
                Statut
              </th>
            </tr>
          </thead>

          <tbody>
            {leaves.map(
              (leave) => (
                <tr
                  key={leave.id}
                >
                  <td style={tdStyle}>
                    {leave.type}
                  </td>

                  <td style={tdStyle}>
                    {
                      leave.date_debut
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      leave.date_fin
                    }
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
                          leave.statut ===
                          "valide"
                            ? "#dcfce7"
                            : leave.statut ===
                              "refuse"
                            ? "#fee2e2"
                            : "#fef3c7",

                        color:
                          leave.statut ===
                          "valide"
                            ? "#166534"
                            : leave.statut ===
                              "refuse"
                            ? "#991b1b"
                            : "#92400e",
                      }}
                    >
                      {
                        leave.statut
                      }
                    </span>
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

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontWeight: "600",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  boxSizing: "border-box",
};

const thStyle = {
  padding: "15px",
  textAlign: "left",
};

const tdStyle = {
  padding: "15px",
  borderBottom:
    "1px solid #e5e7eb",
};

export default Leaves;