import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface Carta {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
  imagen: string;
}

interface CarritoContextProps {
  carrito: Carta[];
  agregarCarta: (carta: Omit<Carta, "cantidad">, cantidad?: number) => void;
  eliminarCarta: (id: string) => void;
}

const CarritoContext = createContext<CarritoContextProps | undefined>(undefined);

export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) throw new Error("useCarrito debe estar dentro de CarritoProvider");
  return context;
};

export const CarritoProvider = ({ children }: { children: ReactNode }) => {
  const [carrito, setCarrito] = useState<Carta[]>([]);

  const agregarCarta = (carta: Omit<Carta, "cantidad">, cantidad: number = 1) => {
    setCarrito(prev => {
      const index = prev.findIndex(item => item.id === carta.id);
      if (index !== -1) {
        const newCarrito = [...prev];
        newCarrito[index].cantidad += cantidad;
        return newCarrito;
      }
      return [...prev, { ...carta, cantidad }];
    });
  };

  const eliminarCarta = (id: string) => {
    setCarrito(prev => prev.filter(item => item.id !== id));
  };

  return (
    <CarritoContext.Provider value={{ carrito, agregarCarta, eliminarCarta }}>
      {children}
    </CarritoContext.Provider>
  );
};
