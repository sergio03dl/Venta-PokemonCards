import { useCarrito } from "./CarritoContext";

export default function Carrito() {
  const { carrito, eliminarCarta } = useCarrito();
  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <div className="p-4 border rounded-md mb-4 w-full max-w-md">
      <h2 className="text-xl font-bold mb-2">Carrito</h2>
      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        carrito.map(item => (
          <div key={item.id} className="flex justify-between items-center mb-2">
            <img src={item.imagen} alt={item.nombre} className="w-12 h-12"/>
            <span>{item.nombre} x {item.cantidad}</span>
            <span>${(item.precio * item.cantidad).toFixed(2)}</span>
            <button onClick={() => eliminarCarta(item.id)} className="bg-red-500 text-white px-2 rounded">Eliminar</button>
          </div>
        ))
      )}
      <p className="font-bold mt-2">Total: ${total.toFixed(2)}</p>
    </div>
  );
}
