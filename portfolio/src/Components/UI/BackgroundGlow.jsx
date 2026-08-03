import "./BackgroundGlow.css";

function BackgroundGlow() {
  return (
    <div className="glow-container" aria-hidden="true">
      <div className="glow-blob glow-1"></div>
      <div className="glow-blob glow-2"></div>
      <div className="glow-blob glow-3"></div>
    </div>
  );
}

export default BackgroundGlow;
