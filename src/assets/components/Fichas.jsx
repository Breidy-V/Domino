export default function Ficha({ ficha, onClick }) {
      return (
        <div
          onClick={onClick}
          style={{
            display: "flex",
            border: "2px solid black",
            borderRadius: 10,
            margin: 5,
            cursor: "pointer",
            background: "white",
            overflow: "hidden",
            boxShadow: "2px 2px 6px rgba(0,0,0,0.3)",
            maxWidth:"125px"
          }}
        >
          {/* lado izquierdo */}
          <div style={{ borderRight: "3px solid black", padding: "4px" }}>
            <Cara valor={ficha.left} />
          </div>

          {/* lado derecho */}
          <div style={{ padding: "4px" }}>
            <Cara valor={ficha.right} />
          </div>
        </div>
      );
}

function Cara({ valor }) {
  const patrones = {
    0: [],
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  const grid = Array(9).fill(null);

  patrones[valor].forEach((i) => {
    grid[i] = <Dot key={i} />;
  });

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        width: 50,
        height: 50,
        justifyItems: "center",
        alignItems: "center",
      }}
    >
      {grid.map((item, i) => (
        <div key={i}>{item}</div>
      ))}
    </div>
  );
}

function Dot() {
  return (
    <div
      style={{
        width: 8,
        height: 8,
        background: "black",
        borderRadius: "50%",
      }}
    />
  );
}
