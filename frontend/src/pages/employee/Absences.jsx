import { useEffect, useState } from "react";
import api from "../../services/api";

function Absences() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [absences, setAbsences] =
    useState([]);

  const [showModal, setShowModal] =
    useState(false);

  const [selectedAbsence, setSelectedAbsence] =
    useState(null);

  const [reason, setReason] =
    useState("");

  const [document, setDocument] =
    useState(null);

  useEffect(() => {
    loadAbsences();
  }, []);

  const loadAbsences = async () => {

    try {

      const response = await api.get(
        `/absences/employee/${user.id}`
      );

      setAbsences(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  const submitJustification = async () => {

    try {

      const formData =
        new FormData();

      formData.append(
        "absence_id",
        selectedAbsence.id
      );

      formData.append(
        "reason",
        reason
      );

      if (document) {

        formData.append(
          "document",
          document
        );
      }

      await api.post(
        "/absences/justify",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        "Justification envoyée"
      );

      setShowModal(false);

      setReason("");

      setDocument(null);

      loadAbsences();

    } catch (error) {

      console.error(error);

      alert(
        "Erreur lors de l'envoi"
      );
    }
  };

  return (
    <div>

      <h1>
        Mes Absences
      </h1>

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
            <tr>
              <th style={thStyle}>
                Date
              </th>

              <th style={thStyle}>
                Statut
              </th>

              <th style={thStyle}>
                Action
              </th>
            </tr>
          </thead>

          <tbody>

            {absences.map(
              (absence) => (

                <tr
                  key={absence.id}
                >
                  <td style={tdStyle}>
                    {absence.date}
                  </td>

                  <td style={tdStyle}>
                    {
                      absence.status
                    }
                  </td>

                  <td style={tdStyle}>

                    {(
  absence.status === "non_justifiee" ||
  absence.status === "en_attente"
) && (
  <button
    onClick={() => {
      setSelectedAbsence(
        absence
      );

      setShowModal(
        true
      );
    }}
    style={{
      background:
        "#f59e0b",

      color:
        "white",

      border:
        "none",

      padding:
        "8px 12px",

      borderRadius:
        "8px",

      cursor:
        "pointer",
    }}
  >
    Justifier
  </button>
)}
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
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "rgba(0,0,0,0.5)",

            display: "flex",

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

              padding: "25px",

              borderRadius:
                "15px",

              width: "500px",
            }}
          >
            <h2>
              Justifier une absence
            </h2>

            <textarea
              value={reason}
              onChange={(e) =>
                setReason(
                  e.target.value
                )
              }
              placeholder="Motif..."
              style={{
                width: "100%",
                height: "120px",
                marginTop: "15px",
              }}
            />

            <br />
            <br />

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) =>
                setDocument(
                  e.target.files[0]
                )
              }
            />

            <br />
            <br />

            <button
              onClick={
                submitJustification
              }
            >
              Envoyer
            </button>

            <button
              onClick={() =>
                setShowModal(
                  false
                )
              }
              style={{
                marginLeft:
                  "10px",
              }}
            >
              Annuler
            </button>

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

export default Absences;