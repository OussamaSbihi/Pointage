import { useEffect, useState } from "react";
import api from "../../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (searchQuery === "") {
      setFilteredEmployees(employees);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredEmployees(
        employees.filter(
          (employee) =>
            employee.name.toLowerCase().includes(query) ||
            employee.email.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery, employees]);

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const createEmployee = async () => {
    try {
      await api.post("/employees", {
        name,
        email,
        password,
      });

      setShowModal(false);

      setName("");
      setEmail("");
      setPassword("");

      fetchEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  const updateEmployee = async () => {
    try {
      await api.put(`/employees/${editingId}`, {
        name,
        email,
      });

      setShowModal(false);
      setEditingId(null);

      setName("");
      setEmail("");
      setPassword("");

      fetchEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteEmployee = async (id) => {
    if (
      !window.confirm(
        "Supprimer cet employé ?"
      )
    ) {
      return;
    }

    try {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  const openCreateModal = () => {
    setEditingId(null);

    setName("");
    setEmail("");
    setPassword("");

    setShowModal(true);
  };

  const openEditModal = (employee) => {
    setEditingId(employee.id);

    setName(employee.name);
    setEmail(employee.email);

    setPassword("");

    setShowModal(true);
  };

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
        <h1>
          Gestion des Employés
        </h1>

        <button
          onClick={openCreateModal}
          style={{
            background:
              "#0ea5e9",
            color: "white",
            border: "none",
            padding:
              "12px 20px",
            borderRadius:
              "10px",
            cursor:
              "pointer",
            fontWeight:
              "600",
          }}
        >
          Ajouter Employé
        </button>
      </div>

      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Rechercher par nom ou email..."
          value={searchQuery}
          onChange={(e) =>
            setSearchQuery(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px 15px",
            border:
              "1px solid #d1d5db",
            borderRadius: "10px",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />
      </div>

      <div
        style={{
          background:
            "white",
          borderRadius:
            "15px",
          overflow:
            "hidden",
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
                Nom
              </th>

              <th style={thStyle}>
                Email
              </th>

              <th style={thStyle}>
                Solde Congés
              </th>

              <th style={thStyle}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map(
              (employee) => (
                <tr
                  key={
                    employee.id
                  }
                >
                  <td style={tdStyle}>
                    {
                      employee.id
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      employee.name
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      employee.email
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
                          employee.leave_balance >
                          10
                            ? "#dcfce7"
                            : employee.leave_balance >=
                              5
                            ? "#fef3c7"
                            : "#fee2e2",

                        color:
                          employee.leave_balance >
                          10
                            ? "#166534"
                            : employee.leave_balance >=
                              5
                            ? "#92400e"
                            : "#991b1b",
                      }}
                    >
                      {
                        employee.leave_balance
                      }{" "}
                      jours
                    </span>
                  </td>

                  <td style={tdStyle}>
                    <button
                      onClick={() =>
                        openEditModal(
                          employee
                        )
                      }
                      style={
                        editButton
                      }
                    >
                      Modifier
                    </button>

                    <button
                      onClick={() =>
                        deleteEmployee(
                          employee.id
                        )
                      }
                      style={
                        deleteButton
                      }
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div
          style={{
            position:
              "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "rgba(0,0,0,0.5)",
            display:
              "flex",
            justifyContent:
              "center",
            alignItems:
              "center",
          }}
        >
          <div
            style={{
              background:
                "white",
              width:
                "450px",
              borderRadius:
                "15px",
              padding:
                "25px",
            }}
          >
            <h2>
              {editingId
                ? "Modifier Employé"
                : "Ajouter Employé"}
            </h2>

            <input
              type="text"
              placeholder="Nom"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              style={
                inputStyle
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              style={
                inputStyle
              }
            />

            {!editingId && (
              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                style={
                  inputStyle
                }
              />
            )}

            <div
              style={{
                display:
                  "flex",
                gap: "10px",
                marginTop:
                  "20px",
              }}
            >
              <button
                onClick={
                  editingId
                    ? updateEmployee
                    : createEmployee
                }
                style={{
                  background:
                    "#0ea5e9",
                  color:
                    "white",
                  border:
                    "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                }}
              >
                {editingId
                  ? "Mettre à jour"
                  : "Créer"}
              </button>

              <button
                onClick={() => {
                  setShowModal(
                    false
                  );
                  setEditingId(
                    null
                  );
                }}
                style={{
                  background:
                    "#e5e7eb",
                  border:
                    "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                  cursor:
                    "pointer",
                }}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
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

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  border:
    "1px solid #d1d5db",
  borderRadius: "10px",
  boxSizing:
    "border-box",
};

const editButton = {
  background: "#0ea5e9",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  marginRight: "10px",
};

const deleteButton = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Employees;