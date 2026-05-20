import { useLocalSearchParams, useRouter } from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CreatureInfo = {
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  stats: { base_stat: number; stat: { name: string } }[];
};

type ApiError = {
  message: string;
};

const Detail = () => {
  const router = useRouter();
  const { pokemonName } = useLocalSearchParams();

  const [fetching, setFetching] = useState(true);
  const [creature, setCreature] = useState<CreatureInfo | null>(null);
  const [apiError, setApiError] = useState<ApiError | null>(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
      .then((response) => response.json())
      .then((result) => setCreature(result))
      .catch((error) => setApiError(error))
      .finally(() => setFetching(false));
  });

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
          Carregando dados...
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

  if (!creature) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "#b71c1c",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Não foi possível encontrar esse Pokémon.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#b71c1c", padding: 20 }}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={{
          backgroundColor: "#ffffff",
          alignSelf: "flex-start",
          paddingVertical: 8,
          paddingHorizontal: 14,
          borderRadius: 20,
        }}
      >
        <Text style={{ color: "#b71c1c", fontWeight: "bold" }}>Voltar</Text>
      </TouchableOpacity>

      <View
        style={{
          marginTop: 24,
          backgroundColor: "#fff",
          borderRadius: 28,
          padding: 22,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#b71c1c",
            textTransform: "capitalize",
          }}
        >
          {pokemonName}
        </Text>

        <Image
          source={{ uri: creature.sprites.front_default }}
          style={{ width: 210, height: 210 }}
        />

        <View
          style={{
            flexDirection: "row",
            gap: 12,
            marginTop: 10,
          }}
        >
          <View
            style={{
              backgroundColor: "#ffebee",
              padding: 14,
              borderRadius: 16,
              minWidth: 110,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#7f0000", fontWeight: "bold" }}>Altura</Text>
            <Text>{creature.height}</Text>
          </View>

          <View
            style={{
              backgroundColor: "#ffebee",
              padding: 14,
              borderRadius: 16,
              minWidth: 110,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#7f0000", fontWeight: "bold" }}>Peso</Text>
            <Text>{creature.weight}</Text>
          </View>
        </View>

        <View style={{ width: "100%", marginTop: 24, gap: 10 }}>
          {creature.stats.map((status, position) => (
            <View
              key={position}
              style={{
                borderWidth: 1,
                borderColor: "#ffcdd2",
                backgroundColor: "#fff5f5",
                padding: 12,
                borderRadius: 14,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ textTransform: "capitalize", fontWeight: "600" }}>
                {status.stat.name}
              </Text>
              <Text style={{ color: "#b71c1c", fontWeight: "bold" }}>
                {status.base_stat}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Detail;
