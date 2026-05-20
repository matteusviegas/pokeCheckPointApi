import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Creature = {
  name: string;
};

type ApiError = {
  message: string;
};

export default function Index() {
  const router = useRouter();

  const [fetching, setFetching] = useState(true);
  const [creatures, setCreatures] = useState<Creature[]>([]);
  const [apiError, setApiError] = useState<ApiError>();

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon")
      .then((response) => response.json())
      .then((result) => setCreatures(result.results))
      .catch((error) => setApiError(error))
      .finally(() => setFetching(false));
  }, []);

  if (fetching) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "#b71c1c",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Carregando lista...
        </Text>
      </SafeAreaView>
    );
  }

  if (apiError) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "#b71c1c",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          {apiError.message}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#b71c1c", padding: 20 }}>
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            color: "#fff",
            fontSize: 32,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Pokédex
        </Text>

        <Text
          style={{
            color: "#ffe5e5",
            textAlign: "center",
            marginTop: 6,
          }}
        >
          Toque em um Pokémon para abrir os detalhes
        </Text>
      </View>

      <FlatList
        data={creatures}
        contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: "#fff",
              paddingVertical: 16,
              paddingHorizontal: 18,
              borderRadius: 22,
            }}
            onPress={() =>
              router.push({
                pathname: "/detail",
                params: { pokemonName: item.name },
              })
            }
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "#b71c1c",
                textTransform: "capitalize",
              }}
            >
              {item.name}
            </Text>

            <Text style={{ color: "#777", marginTop: 4 }}>
              Ver informações do Pokémon
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
