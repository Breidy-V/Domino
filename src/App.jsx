import React, { useState, useEffect } from "react";
import {
  generarFichas,
  mezclar,
  puedeJugar,
  repartir,
} from "./assets/logic/utilidadFichas";
import Ficha from "./assets/components/Fichas";
import "./app.css";
import WinnerCanvas from "./assets/components/WinnerCanvas";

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

  //Maquina
  function jugarIA(jugador, mesa, pozo) {
    const jugables = jugador.filter((f) => puedeJugar(f, mesa));

    if (jugables.length > 0) {
      // prioriza dobles
      const dobles = jugables.filter((f) => f.left === f.right);
      if (dobles.length > 0) {
        return { accion: "jugar", ficha: dobles[0] };
      }

      // si no, la de mayor valor
      const mejor = jugables.sort(
        (a, b) => b.left + b.right - (a.left + a.right),
      )[0];

      return { accion: "jugar", ficha: mejor };
    }

    if (pozo.length > 0) return { accion: "robar" };

    return { accion: "pasar" };
  }
  useEffect(() => {
    const fichas = mezclar(generarFichas());
    const { jugador1, jugador2, pozo } = repartir(fichas);

    setJugador1(jugador1);
    setJugador2(jugador2);
    setPozo(pozo);
  }, []);

  useEffect(() => {
    if (turno === 2 && !mensaje) {
      const timeout = setTimeout(() => {
        const decision = jugarIA(jugador2, mesa, pozo);

        if (decision.accion === "jugar") {
          jugarFicha(decision.ficha);
        } else if (decision.accion === "robar") {
          robar();
        } else {
          setTurno(1); // pasa turno
        }
      }, 1500); // delay para que se vea natural

      return () => clearTimeout(timeout);
    }
  }, [turno, jugador2, mesa, pozo, mensaje]);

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
        {mensaje && <h1>{mensaje}</h1>}

      <section style={{ display: "flex", justifyContent: "space-between" }}>

        <h2>Turno: Jugador {turno}</h2>
        <section id="mesa">
          {mesa.map((f) => (
            <Ficha key={f.id} ficha={f} enMesa={true} />
          ))}
        </section>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          {pozo.map((_, i) => (
            <div
              key={i}
              style={{
                width: 75,
                height: 45,
                background: "#fff",
                borderRadius: 5,
                border: "3px solid black",
                margin: 1,
              }}
            />
          ))}
          <button
            style={{ borderRadius: "10px", padding: "10px" }}
            onClick={robar}
          >
            Cargar Ficha ({pozo.length})
          </button>
        </div>
      </section>

      <section style={{ display: "flex", justifyContent: "space-between" }}>
        <div className="jugador1">
          <h2>Jugador 1</h2>
          <div style={{ display: "flex", flexDirection: "row", gap: 4 }}>
            {jugador1.map((f) => (
              <Ficha
                key={f.id}
                ficha={f}
                enMesa={false}
                onClick={() => turno === 1 && jugarFicha(f)}
              />
            ))}
          </div>
        </div>

        <div className="jugador2">
          <h2>Jugador 2 (IA)</h2>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "3px",
              justifyContent: "flex-end",
              paddingBottom: "5px",
            }}
          >
            {jugador2.map((_, i) => (
              <div
                key={i}
                style={{
                  width: 54,
                  height: 95,
                  background: "#fff",
                  borderRadius: 10,
                  border: "3px solid black",
                  margin: 1,
                }}
              />
            ))}
          </div>
        </div>
      </section>
      <WinnerCanvas mensaje={mensaje} />
    </main>
  );
}
