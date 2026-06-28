import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Circle, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import api from "../../services/api";

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function Settings() {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [radius, setRadius] = useState("");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await api.get("/settings");

      setLatitude(response.data.latitude);
      setLongitude(response.data.longitude);
      setRadius(response.data.radius);
    } catch (error) {
      console.error(error);
    }
  };

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      (error) => {
        console.error(error);
        alert("Accès à la localisation refusé");
      }
    );
  };

  const saveSettings = async (e) => {
    e.preventDefault();

    try {
      await api.put("/settings", {
        latitude,
        longitude,
        radius,
      });

      alert(
        "Paramètres enregistrés avec succès"
      );
    } catch (error) {
      console.error(error);
      alert(
        "Erreur lors de l'enregistrement"
      );
    }
  };

  const handleMapClick = (lat, lng) => {
    setLatitude(lat.toFixed(6));
    setLongitude(lng.toFixed(6));
  };

  return (
    <div>
      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1>Paramètres GPS</h1>

        <p
          style={{
            color: "#6b7280",
          }}
        >
          Configuration de la zone
          autorisée pour le pointage
        </p>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          padding: "30px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
          maxWidth: "700px",
        }}
      >
        <form onSubmit={saveSettings}>
          <div
            style={{
              marginBottom: "20px",
            }}
          >
            <label
              style={labelStyle}
            >
              Latitude
            </label>

            <input
              type="number"
              step="any"
              value={latitude}
              onChange={(e) =>
                setLatitude(
                  e.target.value
                )
              }
              style={inputStyle}
            />
          </div>

          <div
            style={{
              marginBottom: "20px",
            }}
          >
            <label
              style={labelStyle}
            >
              Longitude
            </label>

            <input
              type="number"
              step="any"
              value={longitude}
              onChange={(e) =>
                setLongitude(
                  e.target.value
                )
              }
              style={inputStyle}
            />
          </div>

          <div
            style={{
              marginBottom: "25px",
            }}
          >
            <label
              style={labelStyle}
            >
              Rayon autorisé (mètres)
            </label>

            <input
              type="number"
              value={radius}
              onChange={(e) =>
                setRadius(
                  e.target.value
                )
              }
              style={inputStyle}
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: "15px",
            }}
          >
            <button
              type="button"
              onClick={
                getCurrentLocation
              }
              style={
                secondaryButton
              }
            >
              Utiliser ma position
            </button>

            <button
              type="submit"
              style={
                primaryButton
              }
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>

      <div
        style={{
          marginTop: "30px",
          background: "white",
          borderRadius: "15px",
          padding: "25px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
          maxWidth: "700px",
        }}
      >
        <h3>
          Localisation sur la carte
        </h3>

        <p
          style={{
            color: "#6b7280",
            fontSize: "14px",
            marginBottom: "15px",
          }}
        >
          Cliquez sur la carte pour définir la localisation
        </p>

        {latitude && longitude ? (
          <div
            style={{
              height: "400px",
              borderRadius: "10px",
              overflow: "hidden",
              border:
                "2px solid #e5e7eb",
            }}
          >
            <MapContainer
              center={[
                parseFloat(latitude),
                parseFloat(longitude),
              ]}
              zoom={15}
              style={{
                height: "100%",
                width: "100%",
              }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              />

              <MapClickHandler
                onMapClick={
                  handleMapClick
                }
              />

              <Marker
                position={[
                  parseFloat(latitude),
                  parseFloat(longitude),
                ]}
              />

              {radius && (
                <Circle
                  center={[
                    parseFloat(latitude),
                    parseFloat(longitude),
                  ]}
                  radius={
                    parseFloat(radius)
                  }
                  color="#0ea5e9"
                  fillColor="#0ea5e9"
                  fillOpacity={0.15}
                  weight={2}
                />
              )}
            </MapContainer>
          </div>
        ) : (
          <div
            style={{
              padding: "40px 20px",
              textAlign: "center",
              backgroundColor:
                "#f3f4f6",
              borderRadius: "10px",
              color: "#6b7280",
            }}
          >
            Veuillez entrer une latitude et
            longitude pour afficher la carte
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: "25px",
          background: "white",
          borderRadius: "15px",
          padding: "25px",
          boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)",
          maxWidth: "700px",
        }}
      >
        <h3>
          Configuration actuelle
        </h3>

        <table
          style={{
            width: "100%",
            marginTop: "15px",
            borderCollapse:
              "collapse",
          }}
        >
          <tbody>
            <tr>
              <td style={tdStyle}>
                Latitude
              </td>

              <td style={tdStyle}>
                {latitude}
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Longitude
              </td>

              <td style={tdStyle}>
                {longitude}
              </td>
            </tr>

            <tr>
              <td style={tdStyle}>
                Rayon
              </td>

              <td style={tdStyle}>
                {radius} m
              </td>
            </tr>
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

const tdStyle = {
  padding: "15px",
  borderBottom:
    "1px solid #e5e7eb",
};

const primaryButton = {
  background: "#0ea5e9",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
};

const secondaryButton = {
  background: "#e5e7eb",
  color: "#111827",
  border: "none",
  padding: "12px 20px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
};

export default Settings;