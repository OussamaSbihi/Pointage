import { useEffect, useState } from "react";
import api from "../../services/api";

function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await api.get("/conges");

      setLeaves(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const validateLeave = async (id) => {
  try {
    const response = await api.put(
      `/conges/${id}/validate`
    );

    alert(response.data.message);

    fetchLeaves();
  } catch (error) {

    if (
      error.response &&
      error.response.data.message
    ) {

      alert(
        error.response.data.message
      );

    } else {

      alert(
        "Erreur lors de la validation"
      );
    }

    console.error(error);
  }
};

  const refuseLeave = async (id) => {
    try {
      await api.put(
        `/conges/${id}/refuse`
      );

      fetchLeaves();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredLeaves =
    leaves.filter((leave) => {
      const userName =
        leave.user?.name || "";

      return (
        userName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        leave.type
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      );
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
            Gestion des Congés
          </h1>

          <p
            style={{
              color: "#6b7280",
            }}
          >
            Demandes en attente :
            {" "}
            {filteredLeaves.length}
          </p>
        </div>

        <input
          type="text"
          placeholder="Rechercher par nom ou type..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            width: "350px",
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
                ID
              </th>

              <th style={thStyle}>
                Employé
              </th>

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

              <th style={thStyle}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredLeaves.map(
              (leave) => (
                <tr
                  key={leave.id}
                >
                  <td style={tdStyle}>
                    {leave.id}
                  </td>

                  <td style={tdStyle}>
                    {
                      leave.user
                        ?.name
                    }
                  </td>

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
                        background:
                          "#fef3c7",
                        color:
                          "#92400e",
                        padding:
                          "6px 12px",
                        borderRadius:
                          "20px",
                        fontWeight:
                          "600",
                      }}
                    >
                      {
                        leave.statut
                      }
                    </span>
                  </td>

                  <td style={tdStyle}>
                    <button
                      onClick={() =>
                        validateLeave(
                          leave.id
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
                        refuseLeave(
                          leave.id
                        )
                      }
                      style={
                        refuseButton
                      }
                    >
                      Refuser
                    </button>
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
  marginRight: "10px",
};

const refuseButton = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Leaves;