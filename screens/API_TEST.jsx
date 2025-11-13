import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Platform } from "react-native";
import { OMDB_API_KEY, OMDB_BASE } from "../constants/omdb";

export default function OmdbTest() {
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  const testFetch = async () => {
    setLoading(true);
    setError("");
    setMovie(null);
    try {
      const url = `${OMDB_BASE}?i=tt3896198&apikey=${OMDB_API_KEY}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json?.Response === "False") {
        setError(json?.Error || "OMDb returned an error.");
      } else {
        setMovie(json);
      }
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>OMDb API Test</Text>

      <TouchableOpacity style={styles.button} onPress={testFetch} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Loading..." : "Fetch sample movie"}</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {movie && (
        <View style={styles.card}>
          <Text style={styles.h1}>{movie.Title} <Text style={styles.year}>({movie.Year})</Text></Text>
          {movie.Poster && movie.Poster !== "N/A" ? (
            <Image source={{ uri: movie.Poster }} style={styles.poster} resizeMode="cover" />
          ) : null}
          <Text style={styles.meta}>Rated: {movie.Rated} • Runtime: {movie.Runtime}</Text>
          <Text style={styles.meta}>Genre: {movie.Genre}</Text>
          <Text style={styles.meta}>Director: {movie.Director}</Text>
          <Text style={styles.meta}>IMDB ID: {movie.imdbID}</Text>

          <Text style={styles.h2}>Raw JSON</Text>
          <Text style={styles.code}>{JSON.stringify(movie, null, 2)}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ padding:16, gap:12 },
  title:{ fontSize:22, fontWeight:"700", textAlign:"center", marginVertical:8 },
  button:{ backgroundColor:"#2563eb", padding:12, borderRadius:10, alignItems:"center" },
  buttonText:{ color:"#fff", fontWeight:"700" },
  error:{ color:"#b91c1c", fontWeight:"600", marginTop:8 },
  card:{ backgroundColor:"#fff", borderRadius:12, padding:12, gap:6, elevation:2 },
  h1:{ fontSize:18, fontWeight:"700" },
  year:{ color:"#555", fontWeight:"400" },
  meta:{ color:"#333" },
  h2:{ marginTop:8, fontSize:16, fontWeight:"700" },
  code:{ fontFamily: Platform.select({ ios:"Menlo", android:"monospace" }), fontSize:12, color:"#111" },
  poster:{ width:"100%", height:420, borderRadius:10, marginVertical:8 },
});
