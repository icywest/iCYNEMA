import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSQLiteContext } from "expo-sqlite";

export default function ProfileScreen({ route }) {
  const { userId } = route.params || {};
  const db = useSQLiteContext();
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      if (!userId) return;
      const u = await db.getFirstAsync(
        "SELECT id, email, firstName, lastName FROM users WHERE id = ?",
        [userId]
      );
      setUser(u);
    })();
  }, [db, userId]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.item}>Name: {user?.firstName ?? "-"} {user?.lastName ?? ""}</Text>
      <Text style={styles.item}>Email: {user?.email ?? "-"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  title:{ fontSize:22, fontWeight:"700", marginBottom:12 },
  item:{ fontSize:16, marginVertical:4 },
});
