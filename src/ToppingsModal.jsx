import { useState } from "react";

function ToppingsModal({
  burger,
  toppingsGratis,
  toppingsExtra,
  cerrar,
  agregarConToppings
}) {
  const [seleccionados, setSeleccionados] =
    useState([]);

  const [cantidad, setCantidad] =
    useState(1);

  function toggleTopping(
    topping
  ) {
    if (
      seleccionados.includes(
        topping
      )
    ) {
      setSeleccionados(
        seleccionados.filter(
          (item) =>
            item !== topping
        )
      );
    } else {
      setSeleccionados([
        ...seleccionados,
        topping
      ]);
    }
  }

  const esMalteada =
    burger.nombre ===
    "Malteada de vainilla";

  const toppingsGratisMostrar =
    esMalteada
      ? []
      : toppingsGratis;

  const toppingsExtraMostrar =
    esMalteada
      ? toppingsExtra.filter(
          (item) =>
            item.nombre ===
              "Tocino" ||
            item.nombre ===
              "Oreo" ||
            item.nombre ===
              "Lotus"
        )
      : toppingsExtra.filter(
          (item) =>
            item.nombre !==
              "Oreo" &&
            item.nombre !==
              "Lotus"
        );

  return (
    <div
      onClick={cerrar}
      className="fixed inset-0 bg-black/50 flex justify-center items-center p-4"
    >
      <div
        onClick={(e) =>
          e.stopPropagation()
        }
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl p-8 max-h-[85vh] overflow-y-auto"
      >

        <h2 className="text-4xl font-black text-center mb-8 text-red-500">
          {burger.nombre}
        </h2>

        {!esMalteada && (
          <>
            <h3 className="font-bold text-xl mb-4">
              Gratis
            </h3>

            <div className="grid grid-cols-2 gap-3">

              {toppingsGratisMostrar.map(
                (item) => (
                  <label
                    key={item}
                    className="border rounded-2xl p-3 hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mr-2"
                      onChange={() =>
                        toggleTopping(
                          item
                        )
                      }
                    />

                    {item}
                  </label>
                )
              )}

            </div>
          </>
        )}

        <h3 className="font-bold text-xl mt-8 mb-4">
          Extras
        </h3>

        <div className="grid grid-cols-2 gap-3">

          {toppingsExtraMostrar.map(
            (item) => (
              <label
                key={item.nombre}
                className="border rounded-2xl p-3 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="mr-2"
                  onChange={() =>
                    toggleTopping(
                      item.nombre
                    )
                  }
                />

                {item.nombre}
                <span className="ml-2 text-red-500 font-bold">
                  +${item.precio}
                </span>

              </label>
            )
          )}

        </div>

        <div className="mt-10 text-center">

          <h3 className="font-bold text-xl mb-4">
            Cantidad
          </h3>

          <div className="flex justify-center items-center gap-6">

            <button
              onClick={() =>
                setCantidad(
                  Math.max(
                    1,
                    cantidad - 1
                  )
                )
              }
              className="bg-gray-200 w-12 h-12 rounded-full text-2xl"
            >
              −
            </button>

            <span className="text-2xl font-bold">
              {cantidad}
            </span>

            <button
              onClick={() =>
                setCantidad(
                  cantidad + 1
                )
              }
              className="bg-gray-200 w-12 h-12 rounded-full text-2xl"
            >
              +
            </button>

          </div>

        </div>

        <div className="flex gap-4 mt-10">

          <button
            onClick={cerrar}
            className="flex-1 bg-gray-200 py-4 rounded-full font-semibold"
          >
            Cancelar
          </button>

          <button
            onClick={() =>
              agregarConToppings(
                burger,
                seleccionados,
                cantidad
              )
            }
            className="flex-1 bg-black text-white py-4 rounded-full font-semibold"
          >
            Agregar
          </button>

        </div>

      </div>
    </div>
  );
}

export default ToppingsModal;