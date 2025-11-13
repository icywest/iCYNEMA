import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useSQLiteContext } from "expo-sqlite";

export default function ProfileSetup({ route, navigation }) {
  const { userId } = route.params;
  const db = useSQLiteContext();
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");

  useEffect(() => {
    (async () => {
      const u = await db.getFirstAsync(
        "SELECT firstName, lastName FROM users WHERE id = ?",
        [userId]
      );
      if (u) {
        setFirstName(u.firstName || "");
        setLastName(u.lastName || "");
      }
    })();
  }, [db, userId]);

  const save = async () => {
    const fn = firstName.trim();
    const ln = lastName.trim();
    if (!fn || !ln) {
      Alert.alert("Missing info", "Please enter both first and last name.");
      return;
    }
    await db.runAsync(
      "UPDATE users SET firstName = ?, lastName = ? WHERE id = ?",
      [fn, ln, userId]
    );
    navigation.replace("MainTabs", { userId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Let’s personalize your profile</Text>
      <TextInput style={styles.input} placeholder="First name" value={firstName} onChangeText={setFirstName} />
      <TextInput style={styles.input} placeholder="Last name"  value={lastName}  onChangeText={setLastName} />
      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save & Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:24, justifyContent:"center", backgroundColor:"#f5f7fb" },
  title:{ fontSize:22, fontWeight:"600", marginBottom:16, textAlign:"center", color:"#222" },
  input:{
    height:48, borderColor:"#ddd", borderWidth:1, borderRadius:8,
    paddingHorizontal:12, marginBottom:12, backgroundColor:"#fff", color:"#111"
  },
  button:{
    height:48, borderRadius:8, backgroundColor:"#2563eb",
    alignItems:"center", justifyContent:"center", marginTop:8
  },
  buttonText:{ color:"#fff", fontSize:16, fontWeight:"600" }
});
