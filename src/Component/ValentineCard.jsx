import { useState } from "react";
import bgImage from "../assets/bg.jpg";       // Background image
import heartImage from "../assets/heart.png"; // Card top image

export default function ValentineCard() {
  const [noPosition, setNoPosition] = useState({ top: "0px", left: "0px" });
  const [message, setMessage] = useState("");

  // No button move function
  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 200) - 100;
    const randomLeft = Math.floor(Math.random() * 200) - 100;

    setNoPosition({
      top: `${randomTop}px`,
      left: `${randomLeft}px`,
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Card top image */}
        <img src={bgImage} alt="Valentine Heart" style={styles.topImage} />

        <h1 style={styles.heading}>💖 Will you be my Valentine? 💖</h1>

        <div style={styles.buttons}>
          {/* YES Button */}
          <button
            style={styles.yesBtn}
            onClick={() => {
              setMessage("Yayyy 😍 I knew it ❤️");
              setNoPosition({ top: "0px", left: "0px" }); //  Reset No button
            }}
          >
            Yes
          </button>

          {/* NO Button */}
          <button
            style={{
              ...styles.noBtn,
              position: "relative",
              top: noPosition.top,
              left: noPosition.left,
            }}
            onMouseEnter={moveNoButton}
          >
            No
          </button>
        </div>

        {/* Message */}
        {message && <h2 style={styles.message}>{message}</h2>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    backgroundImage: `url(${heartImage})`, // Correct background
    backgroundSize: "cover",
    backgroundPosition: "center",

    fontFamily: "sans-serif",
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.3)",
    width: "420px",
  },

  topImage: {
    width: "90px",
    marginBottom: "15px",
  },

  heading: {
    fontSize: "26px",
    marginBottom: "30px",
    color: "#ff2e63",
  },

  buttons: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
  },

  yesBtn: {
    background: "#28a745",
    color: "white",
    padding: "12px 30px",
    border: "none",
    borderRadius: "10px",
    fontSize: "18px",
    cursor: "pointer",
  },

  noBtn: {
    background: "#dc3545",
    color: "white",
    padding: "12px 30px",
    border: "none",
    borderRadius: "10px",
    fontSize: "18px",
    cursor: "pointer",
    transition: "0.2s",
  },

  message: {
    marginTop: "25px",
    color: "#ff2e63",
  },
};
