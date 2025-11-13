import { useState } from "react";
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity,
  ActivityIndicator, FlatList, Image, Platform
} from "react-native";
import { OMDB_API_KEY, OMDB_BASE } from "../constants/omdb";

export default function Movies() {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const search = async () => {
    const query = q.trim();
    if (!query) return;
    setLoading(true);
    setError("");
    setResults([]);
    try {
      const url = `${OMDB_BASE}?s=${encodeURIComponent(query)}&type=movie&apikey=${OMDB_API_KEY}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.Response === "False") {
        setError(json.Error || "No results.");
      } else {
        setResults(json.Search || []);
      }
    } catch (e) {
      setError(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.Poster !== "N/A" ? item.Poster : undefined }}
        style={styles.poster}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.Title}</Text>
        <Text style={styles.meta}>{item.Year} • {item.imdbID}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Search movies (e.g., Inception)"
          value={q}
          onChangeText={setQ}
          onSubmitEditing={search}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.btn} onPress={search}>
          <Text style={styles.btnText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" style={{ marginTop: 12 }} />}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={results}
        keyExtractor={(it) => it.imdbID}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  searchRow: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1, height: 44, borderWidth: 1, borderColor: "#ddd", borderRadius: 8,
    paddingHorizontal: 12, backgroundColor: "#fff",
    fontFamily: Platform.select({ ios: "System", android: "sans-serif" }),
  },
  btn: { height: 44, paddingHorizontal: 14, backgroundColor: "#2563eb", borderRadius: 8, alignItems: "center", justifyContent: "center" },
  btnText: { color: "#fff", fontWeight: "700" },
  error: { color: "#b91c1c", marginTop: 8 },
  card: {
    flexDirection: "row", gap: 12, backgroundColor: "#fff",
    borderRadius: 12, padding: 10, marginVertical: 6, elevation: 1,
  },
  poster: { width: 64, height: 96, borderRadius: 6, backgroundColor: "#eee" },
  title: { fontSize: 16, fontWeight: "700" },
  meta: { color: "#555", marginTop: 2 },
});
