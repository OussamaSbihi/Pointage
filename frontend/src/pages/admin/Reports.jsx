import { useEffect, useState } from "react";
import api from "../../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
function Reports() {
  const [employees, setEmployees] = useState([]);
  const [reports, setReports] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    loadEmployees();
    generateReport();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const generateReport = async () => {
    try {
      let url = "/reports?";

      if (date) {
        url += `date=${date}&`;
      }

      if (employeeId) {
        url += `employee_id=${employeeId}`;
      }

      const response = await api.get(url);

      setReports(response.data);
    } catch (error) {
      console.error(error);
    }
  };

 const exportPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Rapport de Pointage", 14, 20);

  doc.setFontSize(11);

  doc.text(
    `Date : ${date || "Toutes les dates"}`,
    14,
    32
  );

  const selectedEmployee = employees.find(
    (e) => e.id === Number(employeeId)
  );

  doc.text(
    `Employé : ${
      selectedEmployee
        ? selectedEmployee.name
        : "Tous les employés"
    }`,
    14,
    40
  );

  autoTable(doc, {
    startY: 50,
    head: [[
      "Employé",
      "Date",
      "Entrée",
      "Sortie",
      "Heures",
      "Manquantes",
      "Retard",
      "Statut",
    ]],

    body: reports.map((report) => [
      report.employee,
      report.date,
      report.first_entry || "-",
      report.last_exit || "-",
      report.worked_hours,
      report.missing_hours,
      report.retard ? "Oui" : "Non",
      report.status,
    ]),
  });

  doc.save(
    `rapport_pointage_${
      date || "global"
    }.pdf`
  );
};

  return (
    <div>
      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <h1>Rapport de Pointage</h1>

        <p
          style={{
            color: "#6b7280",
          }}
        >
          Consultez les rapports de présence des employés
        </p>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          padding: "20px",
          marginBottom: "25px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            alignItems: "end",
          }}
        >
          <div>
            <label
              style={labelStyle}
            >
              Employé
            </label>

            <select
              value={employeeId}
              onChange={(e) =>
                setEmployeeId(
                  e.target.value
                )
              }
              style={inputStyle}
            >
              <option value="">
                Tous les employés
              </option>

              {employees.map(
                (employee) => (
                  <option
                    key={
                      employee.id
                    }
                    value={
                      employee.id
                    }
                  >
                    {employee.name}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label
              style={labelStyle}
            >
              Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(
                  e.target.value
                )
              }
              style={inputStyle}
            />
          </div>

          <div
  style={{
    display: "flex",
    gap: "10px",
  }}
>
  <button
    onClick={generateReport}
    style={generateButton}
  >
    Filtrer
  </button>

  <button
    onClick={exportPDF}
    style={{
      background: "#22c55e",
      color: "white",
      border: "none",
      padding: "12px 20px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
    }}
  >
    Export PDF
  </button>

    
</div>
        </div>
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
                Employé
              </th>

              <th style={thStyle}>
                Date
              </th>

              <th style={thStyle}>
                Entrée
              </th>

              <th style={thStyle}>
                Sortie
              </th>

              <th style={thStyle}>
                Heures
              </th>

              <th style={thStyle}>
                Heures Manquantes
              </th>

              <th style={thStyle}>
                Retard
              </th>

              <th style={thStyle}>
                Statut
              </th>
            </tr>
          </thead>

          <tbody>
            {reports.map(
              (report, index) => (
                <tr
                  key={index}
                >
                  <td style={tdStyle}>
                    {
                      report.employee
                    }
                  </td>

                  <td style={tdStyle}>
                    {report.date}
                  </td>

                  <td style={tdStyle}>
                    {report.first_entry ||
                      "-"}
                  </td>

                  <td style={tdStyle}>
                    {report.last_exit ||
                      "-"}
                  </td>

                  <td style={tdStyle}>
                    {
                      report.worked_hours
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      report.missing_hours
                    }
                  </td>

                  <td style={tdStyle}>
                    {report.retard
                      ? "Oui"
                      : "Non"}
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
                          report.status ===
                          "Complet"
                            ? "#dcfce7"
                            : report.status ===
                              "Absent"
                            ? "#fee2e2"
                            : "#fef3c7",

                        color:
                          report.status ===
                          "Complet"
                            ? "#166534"
                            : report.status ===
                              "Absent"
                            ? "#991b1b"
                            : "#92400e",
                      }}
                    >
                      {
  report.status === "Absent"
    ? "Non pointé"
    : report.status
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
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  minWidth: "220px",
};

const generateButton = {
  background: "#0ea5e9",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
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

export default Reports;