import { useState, useEffect } from "react";
import { CarritoProvider } from "./CarritoContext";
import Carrito from "./Carrito";
import Stock from "./Stock";
import PokemonCard from "./PokemonCard";

type PokemonStat = {
  base_stat: number;
  stat: { name: string };
};

interface Pokemon {
  name: string;
  imagen: string;
  estadisticas: PokemonStat[];
}

// Traer Pokémon con estadísticas
async function getPokemons(page: number, perPage: number = 9): Promise<Pokemon[]> {
  const offset = (page - 1) * perPage;
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${perPage}`
  );
  const data = await res.json();

  const pokemonsData = await Promise.all(
    data.results.map(async (p: any) => {
      const res = await fetch(p.url);
      const pokeData = await res.json();

      return {
        name: pokeData.name,
        imagen: pokeData.sprites.front_default,
        estadisticas: pokeData.stats
      };
    })
  );

  return pokemonsData;
}

export default function VerTienda() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const perPage = 9;

  useEffect(() => {
    getPokemons(page, perPage).then(setPokemons);
  }, [page]);

  const filteredPokemons = pokemons.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <CarritoProvider>
      <Carrito />

      {/* Buscador */}
      <div className="flex justify-center mb-4">
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          className="border p-2 rounded w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grid de cartas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {filteredPokemons.map((p) => (
          <div
            key={p.name}
            className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md flex flex-col items-center"
          >
            <h3 className="text-xl font-bold capitalize mb-2">
              {p.name}
            </h3>

            {/* Tu componente PokemonCard */}
            <PokemonCard
              imagen={p.imagen}
              nombre={p.name}
              estadisticas={p.estadisticas}
            />

            {/* Stock / carrito */}
            <div className="mt-4 w-full">
              <Stock
                stock={10}
                nombre={p.name}
                imagen={p.imagen}
              />
            </div>
          </div>
        ))}

        {filteredPokemons.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No se encontraron Pokémon
          </p>
        )}
      </div>

      {/* Paginación */}
      <div className="flex justify-center space-x-2 mt-4">
        <button
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
          className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
        >
          Anterior
        </button>

        <span className="px-3 py-1 bg-gray-200 rounded dark:text-black">
          {page}
        </span>

        <button
          onClick={() => setPage(prev => prev + 1)}
          className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
        >
          Siguiente
        </button>
      </div>
    </CarritoProvider>
  );
}
