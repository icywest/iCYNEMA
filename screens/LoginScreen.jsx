import { useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, Text, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useSQLiteContext } from "expo-sqlite";

export default function LoginScreen({ navigation }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const db = useSQLiteContext();

  const handleChange = (name, value) => setForm((p) => ({ ...p, [name]: value }));

  const goNext = async (userId) => {
    const user = await db.getFirstAsync(
      "SELECT id, email, firstName, lastName FROM users WHERE id = ?",
      [userId]
    );
    if (!user) {
      Alert.alert("Error", "User not found after login.");
      return;
    }
    if (!user.firstName || !user.lastName) {
      navigation.replace("ProfileSetup", { userId: user.id });
    } else {
      navigation.replace("MainTabs", { userId: user.id });
    }
  };

  const handleSubmit = async () => {
    try {
      const email = form.email.trim();
      const password = form.password;

      if (!email || !password) {
        Alert.alert("Missing fields", "Please fill in all fields");
        return;
      }

      // Try register
      try {
        const res = await db.runAsync(
          "INSERT INTO users (email, password) VALUES (?, ?);",
          [email, password]
        );
        const userId = res.lastInsertRowId;
        Alert.alert("Success", "User registered successfully");
        await goNext(userId);
        return;
      } catch (e) {
        const msg = String(e?.message || "").toLowerCase();
        if (!msg.includes("unique")) throw e;
      }

      // If exists, login
      const existing = await db.getFirstAsync(
        "SELECT id FROM users WHERE email = ? AND password = ?",
        [email, password]
      );
      if (existing?.id) {
        Alert.alert("Welcome back", email);
        await goNext(existing.id);
      } else {
        Alert.alert("Invalid credentials", "Wrong password for this email.");
      }
    } catch (err) {
      console.error("Auth error:", err);
      Alert.alert("Error", "There was an error processing your request");
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <Text style={styles.title}>Welcome</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={form.email}
        onChangeText={(t) => handleChange("email", t)}
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.password}
        onChangeText={(t) => handleChange("password", t)}
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Register / Log in</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", backgroundColor: "#f5f7fb" },
  title: { fontSize: 28, fontWeight: "600", marginBottom: 24, textAlign: "center", color: "#222" },
  input: {
    height: 48, borderColor: "#ddd", borderWidth: 1, borderRadius: 8,
    paddingHorizontal: 12, marginBottom: 12, backgroundColor: "#fff", color: "#111",
  },
  button: {
    height: 48, borderRadius: 8, backgroundColor: "#2563eb",
    alignItems: "center", justifyContent: "center", marginTop: 8,
    shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 6, elevation: 3,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
