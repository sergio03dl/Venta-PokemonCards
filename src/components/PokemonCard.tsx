import React from "react";

type PokemonStat = {
  base_stat: number;
  stat: { name: string };
};

type PokemonCardProps = {
  imagen: string;
  nombre: string;
  estadisticas: PokemonStat[];
};

const PokemonCard: React.FC<PokemonCardProps> = ({ imagen, nombre, estadisticas }) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-4 flex flex-col items-center rounded-lg shadow-md transition-colors">
      <img src={imagen} alt={nombre} className="w-24 h-24" />
      <ul className="text-gray-700 dark:text-gray-200 text-sm w-full mt-2">
        {estadisticas.map((stat) => (
          <li key={stat.stat.name} className="flex justify-between">
            <span className="capitalize">{stat.stat.name}</span>
            <span>{stat.base_stat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PokemonCard;
