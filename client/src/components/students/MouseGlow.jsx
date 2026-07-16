import { useEffect, useState } from "react";

const MouseGlow = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 transition-all duration-150"
      style={{
        background: `radial-gradient(500px at ${mouse.x}px ${mouse.y}px,
          rgba(127,90,240,0.18),
          transparent 80%)`,
      }}
    />
  );
};

export default MouseGlow;