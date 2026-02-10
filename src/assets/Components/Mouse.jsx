
import React, { useEffect, useState, useRef } from "react";

const Mouse = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);
  const [moving, setMoving] = useState(false);
  const moveTimeout = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setMoving(true);

      if (moveTimeout.current) clearTimeout(moveTimeout.current);
      moveTimeout.current = setTimeout(() => setMoving(false), 150);

      // Update short tail when moving
      setTrail((prev) => [
        ...prev.slice(-20),
        { x: e.clientX, y: e.clientY },
      ]);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {/* Main glowing star cursor (always visible) */}
      <div
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className="w-6 h-6 bg-blue-400 animate-pulse shadow-[0_0_25px_8px_rgba(59,130,246,0.7)]"
          style={{
            clipPath:
              "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          }}
        ></div>
      </div>

      {/* Tail appears only while moving */}
      {moving &&
        trail.map((t, i) => (
          <div
            key={i}
            className="fixed pointer-events-none z-[9998]"
            style={{
              left: `${t.x}px`,
              top: `${t.y}px`,
              transform: "translate(-50%, -50%)",
              opacity: (i + 1) / trail.length,
              transition: "opacity 0.15s linear",
            }}
          >
            <div className="w-2 h-2 rounded-full bg-blue-300 shadow-[0_0_10px_3px_rgba(147,197,253,0.6)]"></div>
          </div>
        ))}
    </>
  );
};

export default Mouse;


