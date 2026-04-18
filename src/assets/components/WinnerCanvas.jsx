import { useEffect, useRef } from "react";

export default function WinnerCanvas({ mensaje }) {
  const canvasRef = useRef(null);
 //  espera mensaje ganador
  useEffect(() => {
    if (!mensaje) return;
// ajusta el tamaño de la pantalla
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
// crear particulas
    let particles = [];

    // crear confeti
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 6 + 2,
        speedY: Math.random() * 3 + 1,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      });
    }
// Animacion del texto
    let scale = 0;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 🟡 fondo oscuro transparente
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 🏆 animación de texto
      scale += 0.02;
      if (scale > 1) scale = 1;

      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(scale, scale);

      ctx.fillStyle = "gold";
      ctx.font = "bold 60px Arial";
      ctx.textAlign = "center";

      ctx.fillText(mensaje, 0, 0);

      ctx.restore();

      // 🎊 confeti
      particles.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        p.y += p.speedY;

        if (p.y > canvas.height) {
          p.y = 0;
          p.x = Math.random() * canvas.width;
        }
      });

      requestAnimationFrame(draw);
    }

    draw();
  }, [mensaje]);
  // render del mensaje
  if (!mensaje) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 999,
        pointerEvents: "none",
      }}
    />
  );
}
