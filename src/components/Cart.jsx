function Cart({
    carritoAgrupado,
    eliminarDelCarrito,
    carrito
  }) {
    return (
      <div className="max-w-3xl mx-auto mt-16 bg-white rounded-3xl p-8 shadow-lg mb-20">
  
        <h2 className="text-4xl font-black mb-8">
          🛒 Tu pedido
        </h2>
  
        {Object.values(
          carritoAgrupado
        ).map((item) => (
          <div
            key={
              item.nombre
            }
            className="border-b py-5"
          >
  
            <p className="font-bold text-xl">
              {item.nombre}
            </p>
  
            {item.toppings &&
              item.toppings.map(
                (top) => (
                  <p
                    key={top}
                    className="text-gray-500"
                  >
                    + {top}
                  </p>
                )
              )}
  
            <p className="font-bold mt-2 text-red-500">
              $
              {
                item.precioFinal
              }
            </p>
  
            <button
              onClick={() =>
                eliminarDelCarrito(
                  item.nombre
                )
              }
              className="mt-3 text-red-500"
            >
              ✕ quitar
            </button>
  
          </div>
        ))}
  
        <h2 className="text-3xl font-black mt-8">
          Total: $
          {carrito.reduce(
            (
              acc,
              item
            ) =>
              acc +
              item.precioFinal,
            0
          )}
        </h2>
  
      </div>
    );
  }
  
  export default Cart;