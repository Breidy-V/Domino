// Mezclar
export function mezclar(array) {
  return [...array].sort(() => Math.random() - 0.5);
}


// 👥 Repartir
export function repartir(fichas) {
  return {
    jugador1: fichas.slice(0, 7),
    jugador2: fichas.slice(7, 14),
    pozo: fichas.slice(14),
  };
}

// Validar jugada
export function puedeJugar(ficha, mesa) {
  if (mesa.length === 0) return true;

  const izq = mesa[0].left;
  const der = mesa[mesa.length - 1].right;

  return (
    ficha.left === izq ||
    ficha.right === izq ||
    ficha.left === der ||
    ficha.right === der
  );
}

// Generar fichas
export function generarFichas() {
  const fichas = [];
  let id = 0;

  for (let i = 0; i <= 6; i++) {
    for (let j = i; j <= 6; j++) {
      fichas.push({ id: id++, left: i, right: j });
    }
  }

  return fichas;
}