import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { Scanner } from "@yudiel/react-qr-scanner";
import { useState, useEffect } from "react";

function Attendance() {
  const { user } = useAuth();
  const [showScanner, setShowScanner] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
useEffect(() => {
  if (qrCode) {
    handlePointage();
  }
}, [qrCode]);
  const handlePointage = async () => {
    try {
      setLoading(true);
      setMessage("");

      const qrResponse = await api.post("/qr/validate", {
        code: qrCode,
      });

      if (!qrResponse.data.valid) {
        setMessage("QR invalide");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const locationResponse = await api.post(
              "/location/check",
              {
                latitude,
                longitude,
              }
            );

            if (!locationResponse.data.authorized) {
              setMessage(
                `Hors zone autorisée (${locationResponse.data.distance} m)`
              );
              setLoading(false);
              return;
            }

            

            const pointageResponse = await api.post(
              "/pointage",
              {
                user_id: user.id,
                latitude,
                longitude,
              }
            );

            setMessage(
              `✅ ${pointageResponse.data.type.toUpperCase()} enregistrée`
            );

            setQrCode("");
          } catch (error) {
            console.error(error);
            setMessage("Erreur lors du pointage");
          }

          setLoading(false);
        },
        (error) => {
          console.error(error);
          setLoading(false);
          setMessage("Impossible d'obtenir la localisation");
        }
      );
    } catch (error) {
      console.error(error);
      setLoading(false);
      setMessage("QR invalide ou expiré");
    }
  };

 return (
  <div>
    <div
      style={{
        marginBottom: "25px",
      }}
    >
      <h1>Pointage</h1>

      <p
        style={{
          color: "#6b7280",
        }}
      >
        Scanner le QR Code pour enregistrer votre présence
      </p>
    </div>

    <div
      style={{
        background: "white",
        borderRadius: "15px",
        padding: "25px",
        boxShadow:
          "0 2px 12px rgba(0,0,0,0.08)",
        marginBottom: "25px",
      }}
    >
      <button
        onClick={() =>
          setShowScanner(true)
        }
        style={{
          background: "#0ea5e9",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Scanner QR Code
      </button>

      {showScanner && (
        <div
          style={{
            marginTop: "20px",
            width: "400px",
            maxWidth: "100%",
          }}
        >
          <Scanner
            constraints={{
              facingMode:
                "environment",
            }}
            onScan={(result) => {
              if (
                result &&
                result.length > 0
              ) {
                const qrValue =
                  result[0]
                    .rawValue;

                setQrCode(
                  qrValue
                );

                setShowScanner(
                  false
                );
              }
            }}
            onError={(
              error
            ) => {
              console.error(
                error
              );
            }}
          />
        </div>
      )}
    </div>

    <div
      style={{
        background: "white",
        borderRadius: "15px",
        padding: "25px",
        boxShadow:
          "0 2px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h3>
        Informations du Pointage
      </h3>

      <p>
        <strong>
          QR détecté :
        </strong>{" "}
        {qrCode || "Aucun"}
      </p>

      <button
        onClick={
          handlePointage
        }
        disabled={
          !qrCode || loading
        }
        style={{
          background:
            loading
              ? "#9ca3af"
              : "#22c55e",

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

          marginTop:
            "10px",
        }}
      >
        {loading
          ? "Traitement..."
          : "Pointer"}
      </button>

      {message && (
        <div
          style={{
            marginTop:
              "20px",

            padding:
              "15px",

            borderRadius:
              "10px",

            background:
              message.includes(
                "✅"
              )
                ? "#dcfce7"
                : "#fee2e2",

            color:
              message.includes(
                "✅"
              )
                ? "#166534"
                : "#991b1b",

            fontWeight:
              "600",
          }}
        >
          {message}
        </div>
      )}
    </div>
  </div>
);
}
export default Attendance;