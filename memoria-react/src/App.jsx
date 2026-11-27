
import { useState, useRef, useEffect } from "react";
import "./main.css";

const imagenes = [
  "/Recursos/CartasRecursos/Carta1.png",
  "/Recursos/CartasRecursos/Carta2.png",
  "/Recursos/CartasRecursos/Carta3.png",
  "/Recursos/CartasRecursos/Carta4.png",
  "/Recursos/CartasRecursos/Carta5.png",
  "/Recursos/CartasRecursos/Carta6.png",
  "/Recursos/CartasRecursos/Carta7.png",
  "/Recursos/CartasRecursos/Carta8.png",
];


function mezclar(array) {
  const copia = [...array];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}


function crearMazo() {
  const mazo = [...imagenes, ...imagenes].map((imagen, id) => ({
    id,
    imagen
  }));

  return mezclar(mazo);
}

function App() {
  const [cartas, setCartas] = useState(crearMazo);
  const [volteadas, setVolteadas] = useState([]);
  const [acertadas, setAcertadas] = useState([]);
  const [movimientos, setMovimientos] = useState(0);

  const bloqueo = useRef(false);
  const temporizador = useRef(null);

  
  useEffect(() => {
    return () => clearTimeout(temporizador.current);
  }, []);

  function voltearCarta(carta) {
    if (bloqueo.current) return;
    if (volteadas.includes(carta.id)) return;
    if (acertadas.includes(carta.id)) return;

    if (volteadas.length === 0) {
      setVolteadas([carta.id]);
      return;
    }

    const primeraId = volteadas[0];
    const primeraCarta = cartas.find(
      (c) => c.id === primeraId
    );

    setVolteadas([primeraId, carta.id]);
    setMovimientos((m) => m + 1);

    bloqueo.current = true;

    if (primeraCarta.imagen === carta.imagen) {
      const nuevasAcertadas = [
        ...acertadas,
        primeraId,
        carta.id
      ];

      setAcertadas(nuevasAcertadas);

      temporizador.current = setTimeout(() => {
        setVolteadas([]);
        bloqueo.current = false;
      }, 500);

    } else {
      temporizador.current = setTimeout(() => {
        setVolteadas([]);
        bloqueo.current = false;
      }, 1000);
    }
  }


  function reiniciarJuego() {
    clearTimeout(temporizador.current);

    bloqueo.current = false;
    setCartas(crearMazo());
    setVolteadas([]);
    setAcertadas([]);
    setMovimientos(0);
  }

  const juegoTerminado = acertadas.length === 16;

  return (
    <section className="juego-memoria">

      <h2>Juego de Memoria</h2>

      <p className="contador-movimientos">
        Movimientos: <span>{movimientos}</span>
      </p>

      <div id="tablero">
        {cartas.map((carta) => {
          const estaVolteada =
            volteadas.includes(carta.id) ||
            acertadas.includes(carta.id);

          return (
            <div
              key={carta.id}
              className={`carta ${
                estaVolteada ? "volteada" : ""
              }`}
              onClick={() => voltearCarta(carta)}
            >
              <div className="carta-interior">

                <div className="cara frente">
                  <img
                    src={carta.imagen}
                    alt="Carta del juego"
                  />
                </div>

                <div className="cara reverso"></div>

              </div>
            </div>
          );
        })}
      </div>

      <button
        className="reiniciar-btn"
        onClick={reiniciarJuego}
      >
        Reiniciar Juego
      </button>

      <p className="mensaje">
        {juegoTerminado
          ? `¡FELICIDADES! Has completado el juego en ${movimientos} movimientos.`
          : ""}
      </p>

    </section>
  );
}

export default App;
