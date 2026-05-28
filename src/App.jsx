import { useState, useEffect } from "react";
import "./index.css";
import BurgerCard from "./components/BurgerCard";
import Cart from "./components/Cart";
import ToppingsModal from "./ToppingsModal";
import logo from "./assets/smash-logo.png";

function App() {
  const [carrito, setCarrito] = useState(() => {
    const guardado =
      localStorage.getItem("carrito");

    return guardado
      ? JSON.parse(guardado)
      : [];
  });

  const [
    burgerSeleccionada,
    setBurgerSeleccionada
  ] = useState(null);

  const [
    mensajeVisible,
    setMensajeVisible
  ] = useState(false);

  const [
    scrollActivo,
    setScrollActivo
  ] = useState(false);

  const hamburguesas = [
    {
      nombre: "Smashburger",
      precio: 100,
      descripcion:
        "120g sirloin, queso americano, pan de papa",
      imagen:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200"
    },

    {
      nombre:
        "Double Smashburger",
      precio: 130,
      descripcion:
        "250g sirloin, doble queso",
      imagen:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200"
    },

    {
      nombre:
        "Malteada de vainilla",
      precio: 40,
      descripcion:
        "Vainilla clásica",
      imagen:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1200"
    }
  ];

  const toppingsGratis = [
    "Cebolla",
    "Lechuga",
    "Tomate",
    "Pepinillos",
    "Champiñones"
  ];

  const toppingsExtra = [
    {
      nombre:
        "Huevo estrellado",
      precio: 10
    },

    {
      nombre: "Tocino",
      precio: 10
    },

    {
      nombre:
        "Extra queso",
      precio: 10
    },

    {
      nombre: "Lotus",
      precio: 25
    },

    {
      nombre: "Oreo",
      precio: 10
    }
  ];

  useEffect(() => {
    localStorage.setItem(
      "carrito",
      JSON.stringify(
        carrito
      )
    );
  }, [carrito]);

  useEffect(() => {
    function manejarScroll() {
      setScrollActivo(
        window.scrollY > 120
      );
    }

    window.addEventListener(
      "scroll",
      manejarScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        manejarScroll
      );
  }, []);

  const carritoAgrupado = {};

  carrito.forEach(
    (item) => {
      const key =
        item.nombre +
        JSON.stringify(
          item.toppings ||
            []
        );

      if (
        carritoAgrupado[
          key
        ]
      ) {
        carritoAgrupado[
          key
        ].cantidad++;
      } else {
        carritoAgrupado[
          key
        ] = {
          ...item,
          cantidad: 1
        };
      }
    }
  );

  function agregarAlCarrito(
    burger
  ) {
    setBurgerSeleccionada(
      burger
    );
  }

  function agregarConToppings(
    burger,
    toppingsElegidos,
    cantidad
  ) {
    const extrasPrecio =
      toppingsElegidos.reduce(
        (
          total,
          topping
        ) => {
          const extra =
            toppingsExtra.find(
              (
                item
              ) =>
                item.nombre ===
                topping
            );

          return (
            total +
            (extra
              ? extra.precio
              : 0)
          );
        },
        0
      );

    const burgerFinal =
      {
        ...burger,
        toppings:
          toppingsElegidos,
        precioFinal:
          burger.precio +
          extrasPrecio
      };

    const nuevosItems =
      Array(
        cantidad
      ).fill(
        burgerFinal
      );

    setCarrito([
      ...carrito,
      ...nuevosItems
    ]);

    setBurgerSeleccionada(
      null
    );

    setMensajeVisible(
      true
    );

    setTimeout(() => {
      setMensajeVisible(
        false
      );
    }, 1500);
  }

  function eliminarDelCarrito(
    nombre
  ) {
    const nuevoCarrito =
      carrito.filter(
        (
          item
        ) =>
          item.nombre !==
          nombre
      );

    setCarrito(
      nuevoCarrito
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2]">

      <div
        className={
          scrollActivo
            ? "fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm z-50 px-6 py-4 flex items-center"
            : "text-center pt-12 pb-8"
        }
      >

        <img
          src={logo}
          alt="logo"
          className={
            scrollActivo
              ? "w-20"
              : "w-72 mx-auto"
          }
        />

        <h1
          className={
            scrollActivo
              ? "text-2xl font-black ml-4"
              : "text-6xl font-black mt-6 text-black"
          }
        >
          SMASH BURGER
        </h1>

        {!scrollActivo && (
          <p className="text-gray-500 mt-3 text-lg">
            Sirloin • Papas •
            Malteadas
          </p>
        )}

      </div>

      {scrollActivo && (
        <div className="h-24"></div>
      )}

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {hamburguesas.map(
          (burger) => (
            <BurgerCard
              key={
                burger.nombre
              }
              burger={
                burger
              }
              agregarAlCarrito={
                agregarAlCarrito
              }
            />
          )
        )}

      </div>

      <Cart
        carritoAgrupado={
          carritoAgrupado
        }
        eliminarDelCarrito={
          eliminarDelCarrito
        }
        carrito={
          carrito
        }
      />

      {burgerSeleccionada && (
        <ToppingsModal
          burger={
            burgerSeleccionada
          }
          toppingsGratis={
            toppingsGratis
          }
          toppingsExtra={
            toppingsExtra
          }
          cerrar={() =>
            setBurgerSeleccionada(
              null
            )
          }
          agregarConToppings={
            agregarConToppings
          }
        />
      )}

      {mensajeVisible && (
        <div className="fixed bottom-8 right-8 bg-black text-white px-6 py-4 rounded-2xl shadow-2xl z-50">

          ✅ Agregado al carrito

        </div>
      )}

    </div>
  );
}

export default App;