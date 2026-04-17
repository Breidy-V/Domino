import React, { useState, useEffect } from "react";
import {
  generarFichas,
  mezclar,
  puedeJugar,
  repartir,
} from "./assets/logic/utilidadFichas";
import Ficha from "./assets/components/Fichas";
import "./app.css";

export default function App() {
  const [jugador1, setJugador1] = useState([]);
  const [jugador2, setJugador2] = useState([]);
  const [mesa, setMesa] = useState([]);
  const [pozo, setPozo] = useState([]);
  const [turno, setTurno] = useState(1);
  const [mensaje, setMensaje] = useState("");

  // Colocar ficha (ROTACIÓN SOLO LÓGICA)
  function colocarFicha(ficha, mesa) {
    if (mesa.length === 0) {
      return [{ ...ficha }];
    }

    const izq = mesa[0].left;
    const der = mesa[mesa.length - 1].right;

    // IZQUIERDA
    if (ficha.right === izq) {
      return [{ ...ficha }, ...mesa];
    }

    if (ficha.left === izq) {
      return [{ ...ficha, left: ficha.right, right: ficha.left }, ...mesa];
    }

    // DERECHA
    if (ficha.left === der) {
      return [...mesa, { ...ficha }];
    }

    if (ficha.right === der) {
      return [...mesa, { ...ficha, left: ficha.right, right: ficha.left }];
    }

    return null;
  }

  // Ver si tiene movimientos
  function tieneMovimientos(jugador, mesa) {
    return jugador.some((f) => puedeJugar(f, mesa));
  }

  // Verificar estado
  function verificarEstado(j1, j2, mesa, pozo, setMensaje) {
    if (j1.length === 0) {
      setMensaje("🏆 Jugador 1 gana");
      return true;
    }

    if (j2.length === 0) {
      setMensaje("🏆 Jugador 2 gana");
      return true;
    }

    const j1Puede = tieneMovimientos(j1, mesa);
    const j2Puede = tieneMovimientos(j2, mesa);

    if (!j1Puede && !j2Puede && pozo.length === 0) {
      setMensaje("🔒 Juego bloqueado");
      return true;
    }

    return false;
  }
  useEffect(() => {
    const fichas = mezclar(generarFichas());
    const { jugador1, jugador2, pozo } = repartir(fichas);

    setJugador1(jugador1);
    setJugador2(jugador2);
    setPozo(pozo);
  }, []);

  function jugarFicha(ficha) {
    if (mensaje) return;

    if (!puedeJugar(ficha, mesa)) {
      alert("Movimiento inválido");
      return;
    }

    const nuevaMesa = colocarFicha(ficha, mesa);
    if (!nuevaMesa) return;

    let j1 = jugador1;
    let j2 = jugador2;

    if (turno === 1) {
      j1 = jugador1.filter((f) => f.id !== ficha.id);
      setJugador1(j1);
    } else {
      j2 = jugador2.filter((f) => f.id !== ficha.id);
      setJugador2(j2);
    }

    setMesa(nuevaMesa);

    if (verificarEstado(j1, j2, nuevaMesa, pozo, setMensaje)) return;

    setTurno(turno === 1 ? 2 : 1);
  }

  function robar() {
    if (mensaje) return;

    const jugadorActual = turno === 1 ? jugador1 : jugador2;

    if (tieneMovimientos(jugadorActual, mesa)) {
      alert("Tienes jugadas disponibles");
      return;
    }

    if (pozo.length === 0) return;

    const ficha = pozo[0];
    const nuevoPozo = pozo.slice(1);
    setPozo(nuevoPozo);

    if (turno === 1) {
      setJugador1([...jugador1, ficha]);
    } else {
      setJugador2([...jugador2, ficha]);
    }
  }

  return (
    <main>
      <h1> Dominó </h1>

      <h2>Mesa</h2>
      <section id="mesa">

        {mesa.map((f) => (
          <Ficha key={f.id} ficha={f} />
        ))}
      </section>

      <h2>Turno: Jugador {turno}</h2>

      {mensaje && <h2>{mensaje}</h2>}

      <button style={{ padding: "15px", borderRadius: "10px" }} onClick={robar}>
        Cargar Ficha ({pozo.length})
      </button>

      <h2>Jugador 1</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {jugador1.map((f) => (
          <Ficha
            key={f.id}
            ficha={f}
            onClick={() => turno === 1 && jugarFicha(f)}
          />
        ))}
      </div>

    </main>
  );
}
