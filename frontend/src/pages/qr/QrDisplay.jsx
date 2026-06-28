import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import api from "../../services/api";

function QrDisplay() {
  const [qr, setQr] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    loadQr();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!qr) return;

      const remaining =
        Math.floor(
          (new Date(qr.expires_at) - new Date()) / 1000
        );

      if (remaining <= 0) {
        generateNewQr();
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);
    console.log("QR =", qr);
console.log("EXPIRES =", qr?.expires_at);

    return () => clearInterval(timer);
  }, [qr]);

  const loadQr = async () => {
    try {
      const response = await api.get("/qr/current");

      if (response.data) {
        setQr(response.data);
      } else {
        generateNewQr();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const generateNewQr = async () => {
    try {
      const response = await api.post("/qr/generate");

      setQr(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);

    const secs = seconds % 60;

    return `${minutes}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  if (!qr) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <h1 style={styles.loadingText}>Loading QR...</h1>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>📋 Employee Check-In</h1>
          <p style={styles.subtitle}>Scan QR code to check in</p>
        </div>

        <div style={styles.qrWrapper}>
          <div style={styles.qrContainer}>
            <QRCode
              value={qr.code}
              size={280}
              style={styles.qrCode}
            />
          </div>
        </div>

        <div style={styles.codeContainer}>
          <span style={styles.codeLabel}>QR Code</span>
          <p style={styles.codeValue}>{qr.code}</p>
        </div>

        <div style={styles.timerContainer}>
          <div style={styles.timerIcon}>⏱️</div>
          <div>
            <p style={styles.timerLabel}>Time Remaining</p>
            <h2 style={styles.timerValue}>
              {formatTime(timeLeft)}
            </h2>
          </div>
        </div>

        <button onClick={generateNewQr} style={styles.refreshButton}>
          🔄 Generate New QR
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    padding: "20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
    padding: "48px 40px 40px",
    maxWidth: "480px",
    width: "100%",
    transition: "all 0.3s ease",
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1a1a2e",
    margin: "0 0 8px 0",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#666",
    margin: 0,
  },
  qrWrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "28px",
  },
  qrContainer: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
    border: "2px solid #f0f4f8",
  },
  qrCode: {
    display: "block",
    margin: "0 auto",
  },
  codeContainer: {
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    padding: "16px 20px",
    marginBottom: "24px",
    textAlign: "center",
    border: "1px solid #e2e8f0",
  },
  codeLabel: {
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#94a3b8",
    display: "block",
    marginBottom: "4px",
  },
  codeValue: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: 0,
    fontFamily: "monospace",
    wordBreak: "break-all",
  },
  timerContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "14px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    padding: "16px 20px",
    marginBottom: "28px",
    border: "1px solid #e2e8f0",
  },
  timerIcon: {
    fontSize: "28px",
  },
  timerLabel: {
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#94a3b8",
    margin: "0 0 2px 0",
  },
  timerValue: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#4a6cf7",
    margin: 0,
    fontVariantNumeric: "tabular-nums",
  },
  refreshButton: {
    width: "100%",
    padding: "14px 20px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#ffffff",
    backgroundColor: "#4a6cf7",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "background-color 0.2s ease, transform 0.1s ease",
    letterSpacing: "0.3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    gap: "20px",
  },
  spinner: {
    width: "48px",
    height: "48px",
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #4a6cf7",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  loadingText: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: 0,
  },
};

// Add keyframe animation for spinner
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default QrDisplay;