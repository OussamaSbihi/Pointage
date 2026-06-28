import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminAbsences() {
  const [absences, setAbsences] = useState([]);

  useEffect(() => {
    loadAbsences();
  }, []);

  const loadAbsences = async () => {
    try {
      const response = await api.get("/absences");
      setAbsences(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const approveAbsence = async (id) => {
    try {
      await api.put(`/absences/${id}/approve`);
      loadAbsences();
    } catch (error) {
      console.error(error);
      alert("Erreur");
    }
  };

  const rejectAbsence = async (id) => {
    try {
      await api.put(`/absences/${id}/reject`);
      loadAbsences();
    } catch (error) {
      console.error(error);
      alert("Erreur");
    }
  };

  const convertToLeave = async (id) => {
    try {
      await api.put(`/absences/${id}/leave`);
      loadAbsences();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Erreur"
      );
    }
  };

  const convertToMissingHours = async (id) => {
    try {
      await api.put(
        `/absences/${id}/missing-hours`
      );

      loadAbsences();
    } catch (error) {
      console.error(error);
      alert("Erreur");
    }
  };

  return (
    <div>
      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <h1>Gestion des Absences</h1>

        <p
          style={{
            color: "#6b7280",
          }}
        >
          Gestion des absences et justificatifs
        </p>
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
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f3f4f6",
              }}
            >
              <th style={thStyle}>
                Employé
              </th>

              <th style={thStyle}>
                Date
              </th>

              <th style={thStyle}>
                Statut
              </th>

              <th style={thStyle}>
                Motif
              </th>

              <th style={thStyle}>
                Document
              </th>

              <th style={thStyle}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
           
  {absences
    .filter(
      (absence) =>
        absence.status === "en_attente"
    )
    .map((absence) => (
                <tr
                  key={absence.id}
                >
                  <td style={tdStyle}>
                    {
                      absence.user
                        ?.name
                    }
                  </td>

                  <td style={tdStyle}>
                    {absence.date}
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
                          absence.status ===
                          "en_attente"
                            ? "#fef3c7"
                            : absence.status ===
                              "justifiee"
                            ? "#dcfce7"
                            : "#fee2e2",

                        color:
                          absence.status ===
                          "en_attente"
                            ? "#92400e"
                            : absence.status ===
                              "justifiee"
                            ? "#166534"
                            : "#991b1b",
                      }}
                    >
                      {
                        absence.status
                      }
                    </span>
                  </td>

                  <td style={tdStyle}>
                    {absence.reason ||
                      "-"}
                  </td>

                  <td style={tdStyle}>
                    {absence.justification_file ? (
                      <a
                        href={`http://127.0.0.1:8000/storage/${absence.justification_file}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Voir
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td style={tdStyle}>
                    {absence.status ===
                      "en_attente" && (
                      <>
                        <button
                          onClick={() =>
                            approveAbsence(
                              absence.id
                            )
                          }
                          style={
                            validateButton
                          }
                        >
                          Valider
                        </button>

                        <button
                          onClick={() =>
                            rejectAbsence(
                              absence.id
                            )
                          }
                          style={
                            refuseButton
                          }
                        >
                          Refuser
                        </button>
                      </>
                    )}

                    {absence.status ===
                      "non_justifiee" && (
                      <>
                        <button
                          onClick={() =>
                            convertToLeave(
                              absence.id
                            )
                          }
                          style={
                            leaveButton
                          }
                        >
                          Congé
                        </button>

                        <button
                          onClick={() =>
                            convertToMissingHours(
                              absence.id
                            )
                          }
                          style={
                            missingButton
                          }
                        >
                          Heures
                        </button>
                      </>
                    )}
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

const validateButton = {
  background: "#22c55e",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  marginRight: "8px",
};

const refuseButton = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

const leaveButton = {
  background: "#3b82f6",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  marginRight: "8px",
};

const missingButton = {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default AdminAbsences;