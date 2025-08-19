import { fetchClashData } from "./api";

export async function fetchPlayerData(tag: string, token: string) {
  return await fetchClashData(`players/%23${tag}`, token);
}

export async function fetchBattleLog(tag: string, token: string) {
  return await fetchClashData(`players/%23${tag}/battlelog`, token);
}
