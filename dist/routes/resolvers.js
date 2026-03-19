import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
const URLBASE = process.env.URLAPI;
export const resolvers = {
    Query: {
        // Todos los campeones
        getAllChampions: async () => {
            const url = `${URLBASE}.json`;
            const response = await axios.get(url);
            // La API devuelve un objeto con keys = nombre del campeón
            // Ejemplo: { Aatrox: {...}, Ahri: {...}, ... }
            const champions = Object.values(response.data.data);
            return champions;
        },
        // Un campeón específico
        getChampion: async (_, { id }) => {
            const url = `${URLBASE}/${id}.json`;
            const response = await axios.get(url);
            // La API devuelve un objeto con la key = id
            const champion = response.data.data[id];
            // Mapear skins para agregar la URL completa
            champion.skins = champion.skins.map((skin) => ({
                ...skin,
                splashUrl: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${id}_${skin.num}.jpg`,
            }));
            return champion;
        },
    },
};
//# sourceMappingURL=resolvers.js.map