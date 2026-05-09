import { useMemo, useState } from "react";

import photo1 from "./assets/photo1.jpg";
import photo2 from "./assets/photo2.jpg";
import photo3 from "./assets/photo3.jpg";

function App() {
  const [showMessage, setShowMessage] = useState(false);
  const [reason, setReason] = useState("");
  const [openedGift, setOpenedGift] = useState(false);

  const hearts = useMemo(
    () =>
      Array.from({ length: 30 }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        duration: `${5 + Math.random() * 7}s`,
        delay: `${Math.random() * 5}s`,
        size: `${18 + Math.random() * 24}px`,
      })),
    []
  );

  const reasons = [
    "потому что твоя улыбка делает мой день лучше ☀️",
    "потому что рядом с тобой мне спокойно 💕",
    "потому что ты самая милая 🌸",
    "потому что ты умеешь делать обычные моменты особенными ✨",
    "потому что ты мой самый любимый человек ❤️",
  ];

  const showRandomReason = () => {
    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
    setReason(randomReason);
  };

  return (
    <div className="page" style={styles.page}>
      {hearts.map((heart) => (
        <span
          key={heart.id}
          style={{
            ...styles.heart,
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            fontSize: heart.size,
          }}
        >
          💖
        </span>
      ))}

      <div className="card" style={styles.card}>
        <p style={styles.badge}>маленький сайт для тебя моя любимая Даяночка</p>

        <h1 style={styles.title}>Для самой прекрасной 💕</h1>

        <p style={styles.text}>
          Ты — самое лучшее, что случалось со мной и не только в этом году. Этот сайт я сделал, чтобы
          напомнить тебе, насколько ты особенная, и чтобы даже на расстоянии ты ощущала насколько сильно я тебя люблю ✨
        </p>

        <div className="buttons" style={styles.buttons}>
          <button style={styles.button} onClick={() => setShowMessage(true)}>
            Нажми сюда ❤️
          </button>

          <button style={styles.secondButton} onClick={showRandomReason}>
            Почему я тебя люблю? 💌
          </button>

          <button style={styles.giftButton} onClick={() => setOpenedGift(true)}>
            Открыть сюрприз 🎁
          </button>
        </div>

        {showMessage && (
          <div style={styles.messageBox}>
            <p style={styles.secret}>Я очень счастлив, что ты есть у меня 🌸</p>
            <p style={styles.secret2}>Ты делаешь мой мир ярче каждый день 💫</p>
          </div>
        )}

        {reason && <p style={styles.reason}>{reason}</p>}

        {openedGift && (
          <div style={styles.gift}>
            <h2 style={styles.giftTitle}>Сюрприз 💖</h2>
            <p style={styles.giftText}>
              Я не знаю, как идеально сказать это словами, но знай: ты для меня
              очень важна. И я хочу видеть твою улыбку как можно чаще.
            </p>
          </div>
        )}

        <div className="gallery" style={styles.gallery}>
          <img src={photo1} alt="Наше фото 1" style={styles.image} />
          <img src={photo2} alt="Наше фото 2" style={styles.image} />
          <img src={photo3} alt="Наше фото 3" style={styles.image} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #ff758c 0%, #ff7eb3 45%, #fad0c4 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },

  heart: {
    position: "absolute",
    bottom: "-60px",
    animation: "float linear infinite",
    opacity: 0.8,
    zIndex: 1,
  },

  card: {
    position: "relative",
    zIndex: 2,
    width: "100%",
    maxWidth: "820px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(16px)",
    borderRadius: "34px",
    padding: "45px 35px",
    textAlign: "center",
    boxShadow: "0 12px 40px rgba(0,0,0,0.22)",
    border: "1px solid rgba(255,255,255,0.35)",
    animation: "cardAppear 0.8s ease",
  },

  badge: {
    display: "inline-block",
    padding: "8px 16px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.25)",
    color: "#fff",
    fontSize: "14px",
    marginBottom: "15px",
  },

  title: {
    color: "#fff",
    fontSize: "clamp(34px, 6vw, 56px)",
    margin: "0 0 20px",
  },

  text: {
    color: "#fff",
    fontSize: "clamp(18px, 3vw, 23px)",
    lineHeight: "1.6",
    marginBottom: "30px",
  },

  buttons: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "12px",
  },

  button: {
    background: "#fff",
    color: "#ff4f81",
    border: "none",
    borderRadius: "50px",
    padding: "15px 28px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  secondButton: {
    background: "rgba(255,255,255,0.25)",
    color: "#fff",
    border: "2px solid #fff",
    borderRadius: "50px",
    padding: "13px 25px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  giftButton: {
    background: "#ff4f81",
    color: "#fff",
    border: "2px solid rgba(255,255,255,0.8)",
    borderRadius: "50px",
    padding: "13px 25px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  messageBox: {
    marginTop: "28px",
    animation: "fadeIn 0.8s ease",
  },

  secret: {
    color: "#fff",
    fontSize: "25px",
    fontWeight: "bold",
    marginBottom: "8px",
  },

  secret2: {
    color: "#fff",
    fontSize: "20px",
  },

  reason: {
    marginTop: "22px",
    color: "#fff",
    fontSize: "22px",
    fontWeight: "bold",
    animation: "pop 0.5s ease",
  },

  gift: {
    marginTop: "25px",
    padding: "22px",
    borderRadius: "24px",
    background: "rgba(255,255,255,0.25)",
    color: "#fff",
    animation: "fadeIn 0.8s ease",
  },

  giftTitle: {
    margin: "0 0 10px",
    fontSize: "28px",
  },

  giftText: {
    margin: 0,
    fontSize: "19px",
    lineHeight: "1.6",
  },

  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginTop: "30px",
  },

  image: {
    width: "100%",
    height: "230px",
    objectFit: "cover",
    borderRadius: "22px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.22)",
  },
};

export default App;