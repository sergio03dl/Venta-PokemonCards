import { useState } from "react";
import { useCarrito } from "./CarritoContext";

type Props = {
  stock: number;
  nombre: string;
  imagen: string;
  precio?: number;
};

export default function Stock({ stock, nombre, imagen, precio = 10 }: Props) {
  const [cantidad, setCantidad] = useState(1);
  const [stockActual, setStockActual] = useState(stock);
  const { agregarCarta } = useCarrito();

  const agregar = () => {
    if (cantidad > stockActual) return alert("No hay suficiente stock");
    setStockActual(stockActual - cantidad);
    agregarCarta({ id: nombre, nombre, precio, imagen }, cantidad);
    alert(`${cantidad} ${nombre} agregadas al carrito`);
  };

  return (
    <div className="mt-2 flex flex-col items-center">
      <span>Stock disponible: {stockActual}</span>
      <div className="flex mt-1">
        <input
          type="number"
          min={1}
          max={stockActual}
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
          className="border p-1 w-16 mr-2 rounded dark:text-black"
        />
        <button
          onClick={agregar}
          disabled={stockActual === 0}
          className={`px-3 py-1 rounded text-white ${
            stockActual === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-500 transition"
          }`}
        >
          Agregar
        </button>
      </div>
    </div>
  );
}
