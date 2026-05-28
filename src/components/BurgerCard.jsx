function BurgerCard({
    burger,
    agregarAlCarrito
  }) {
    return (
      <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition">
  
        <img
          src={burger.imagen}
          alt={burger.nombre}
          className="w-full h-64 object-cover"
        />
  
        <div className="p-6">
  
          <h2 className="text-2xl font-bold">
            {burger.nombre}
          </h2>
  
          <p className="text-gray-500 mt-2">
            {
              burger.descripcion
            }
          </p>
  
          <div className="flex justify-between items-center mt-6">
  
            <p className="text-2xl font-black text-red-500">
              $
              {burger.precio}
            </p>
  
            <button
              onClick={() =>
                agregarAlCarrito(
                  burger
                )
              }
              className="bg-black text-white px-5 py-3 rounded-full hover:scale-105 transition"
            >
              Ordenar
            </button>
  
          </div>
  
        </div>
  
      </div>
    );
  }
  
  export default BurgerCard;