import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import TiltedCard, { TiltedCardLayer } from "./react-bits/TiltedCard.jsx";

const phases = [
  { label: "Website", detail: "Read relevant public pages.", icon: "page" },
  { label: "Evidence", detail: "Find signals that support each idea.", icon: "evidence" },
  { label: "Workflow", detail: "Turn the strongest ideas into steps.", icon: "steps" },
];

function DeckDiagram({ phase }) {
  return (
    <div className="deck-diagram" data-phase={phase} aria-hidden="true">
      <TiltedCardLayer depth={8} className="deck-background">
        <div className="deck-grid"></div>
        <div className="deck-outline"></div>
        <div className="deck-track"><i></i><i></i><i></i></div>
      </TiltedCardLayer>
      <TiltedCardLayer depth={22}>
        <div className="deck-sheet sheet-website">
          <span className="sheet-icon page-icon"><i></i><i></i><i></i></span>
          <small>Website</small><strong>Contact page</strong>
          <span className="sheet-lines"><i></i><i></i></span>
        </div>
      </TiltedCardLayer>
      <TiltedCardLayer depth={36}>
        <div className="deck-sheet sheet-evidence">
          <span className="sheet-icon evidence-icon"><i></i><i></i><i></i><i></i></span>
          <small>Evidence</small><strong>Inquiry form</strong>
          <span className="sheet-lines"><i></i><i></i></span>
        </div>
      </TiltedCardLayer>
      <TiltedCardLayer depth={46}>
        <div className="deck-sheet sheet-workflow">
          <span className="sheet-icon steps-icon"><i></i><i></i><i></i></span>
          <small>Workflow</small><strong>Route new inquiries</strong>
          <span className="sheet-lines"><i></i><i></i></span>
        </div>
      </TiltedCardLayer>
    </div>
  );
}

function AuditMotion() {
  const [phase, setPhase] = useState(0);
  const [moving, setMoving] = useState(() => !document.body.classList.contains("motion-off")
    && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [systemReduced, setSystemReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const handlePreference = (event) => setSystemReduced(event.matches);
    const handleMotion = (event) => setMoving(event.detail);
    preference.addEventListener("change", handlePreference);
    window.addEventListener("audit:motion-change", handleMotion);
    return () => {
      preference.removeEventListener("change", handlePreference);
      window.removeEventListener("audit:motion-change", handleMotion);
    };
  }, []);

  const animate = moving && !systemReduced;
  return (
    <section className="preview-shell" aria-labelledby="preview-title">
      <div className="preview-header">
        <h2 id="preview-title">Audit preview</h2>
        <button type="button" className="preview-motion" hidden={systemReduced} aria-pressed={!animate}
          onClick={() => window.dispatchEvent(new Event("audit:motion-toggle"))}>
          <span className={animate ? "pause-icon" : "play-icon"} aria-hidden="true"></span>
          {animate ? "Pause motion" : "Resume motion"}
        </button>
      </div>
      <TiltedCard className="preview-tilt" containerHeight="100%" containerWidth="100%"
        imageWidth="100%" imageHeight="100%" radius={10} perspective={1250}
        rotateAmplitude={animate ? 9 : 0} parallax={animate ? .64 : 0}
        scaleOnHover={animate ? 1.015 : 1} glare={animate ? .22 : 0}
        glareColor="#e69b89" shadow={0} floating={animate}
        gyroscope={false} intro={false} showTooltip={false}>
        <DeckDiagram phase={phase} />
      </TiltedCard>
      <div className="preview-controls" role="group" aria-label="Audit stages">
        {phases.map(({ label, icon }, index) => (
          <button type="button" key={label} aria-pressed={index === phase} onClick={() => setPhase(index)}>
            <span className={`preview-step-icon ${icon}`} aria-hidden="true"></span>{label}
          </button>
        ))}
      </div>
      <p className="preview-detail" aria-live="polite">{phases[phase].detail}</p>
    </section>
  );
}

createRoot(document.getElementById("audit-preview")).render(<AuditMotion />);
