import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveBattle(battle: any) {
  const existing = JSON.parse((await AsyncStorage.getItem("battles")) || "[]");
  existing.push(battle);
  await AsyncStorage.setItem("battles", JSON.stringify(existing));
}

export async function getBattles() {
  return JSON.parse((await AsyncStorage.getItem("battles")) || "[]");
}
