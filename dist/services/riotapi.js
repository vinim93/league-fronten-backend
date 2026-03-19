import axios from "axios";
const VERSION = "14.5.1";
const BASE_URL = `http://ddragon.leagueoflegends.com/cdn/${VERSION}/data/en_US`;
export async function getChampionById(id) {
    const url = `${BASE_URL}/champion/${id}.json`;
    const response = await axios.get(url);
    return response.data.data[id];
}
export async function getAllChampions() {
    const url = `${BASE_URL}/champion.json`;
    const response = await axios.get(url);
    console.log(response);
    return Object.values(response.data.data);
}
//# sourceMappingURL=riotapi.js.map