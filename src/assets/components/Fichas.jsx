import { useState } from "react";

export default function Ficha({ ficha, onClick, enMesa }) {
  const esDoble = ficha.left === ficha.right;

  const esVertical = !enMesa || esDoble;

  const fichaHorizontal = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "5px",
    border: "3px solid black",
    width: "90px",
    height: "45px",
    borderRadius: 10,
    padding: "4px",
    background: "white",
  };

  const fichaVertical = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    border: "3px solid black",
    width: "45px",
    height: "90px",
    borderRadius: 10,
    padding: "4px",
    background: "white",
  };

  return (
    <div onClick={onClick} style={esVertical ? fichaVertical : fichaHorizontal}>
      <div
        style={{
          borderRight: !esVertical ? "3px solid black" : "none",
          borderBottom: esVertical ? "3px solid black" : "none",
        }}
      >
        <Cara valor={ficha.left} />
      </div>

      <div>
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
        width: 40,
        height: 40,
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
