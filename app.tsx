import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";
import { fetchPlayerData } from "./src/clash";
import { saveBattle, getBattles } from "./src/storage";

export default function App() {
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [trophies, setTrophies] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    (async () => {
      const battles = await getBattles();
      if (battles.length > 0) {
        setHistory(battles.map((b) => b.trophies));
        setWins(battles.filter((b) => b.result === "Win").length);
        setLosses(battles.filter((b) => b.result === "Loss").length);
        setTrophies(battles[battles.length - 1].trophies);
      }
    })();
  }, []);

  const recordResult = async (result: "Win" | "Loss") => {
    const newTrophies =
      trophies + (result === "Win" ? 10 : -10); // simple +/-10
    const battle = { result, trophies: newTrophies };
    await saveBattle(battle);
    setTrophies(newTrophies);
    setHistory([...history, newTrophies]);
    if (result === "Win") setWins(wins + 1);
    else setLosses(losses + 1);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#7c3aed" }}>
      <View style={{ padding: 20, marginTop: 60 }}>
        <Text style={{ fontSize: 32, fontWeight: "bold", color: "white" }}>
          Clash Royale Tracker
        </Text>

        <View style={{ flexDirection: "row", marginTop: 20, gap: 20 }}>
          <View style={{ flex: 1, backgroundColor: "white", borderRadius: 16, padding: 20 }}>
            <Text style={{ fontSize: 20 }}>Wins</Text>
            <Text style={{ fontSize: 36, color: "green" }}>{wins}</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: "white", borderRadius: 16, padding: 20 }}>
            <Text style={{ fontSize: 20 }}>Losses</Text>
            <Text style={{ fontSize: 36, color: "red" }}>{losses}</Text>
          </View>
        </View>

        <View style={{ marginTop: 20, backgroundColor: "#facc15", borderRadius: 16, padding: 20 }}>
          <Text style={{ fontSize: 20 }}>Trophies</Text>
          <Text style={{ fontSize: 36 }}>{trophies}</Text>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 20 }}>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 15, borderRadius: 12 }}
            onPress={() => recordResult("Win")}
          >
            <Text style={{ color: "white", fontSize: 18 }}>Win</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ backgroundColor: "red", padding: 15, borderRadius: 12 }}
            onPress={() => recordResult("Loss")}
          >
            <Text style={{ color: "white", fontSize: 18 }}>Loss</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 40 }}>
          <Text style={{ color: "white", fontSize: 20, marginBottom: 10 }}>
            Trophy History
          </Text>
          {history.length > 0 && (
            <LineChart
              data={{
                labels: history.map((_, i) => `${i + 1}`),
                datasets: [{ data: history }],
              }}
              width={Dimensions.get("window").width - 40}
              height={220}
              yAxisSuffix=""
              chartConfig={{
                backgroundColor: "#1e293b",
                backgroundGradientFrom: "#9333ea",
                backgroundGradientTo: "#ec4899",
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              }}
              style={{ borderRadius: 16 }}
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
}
