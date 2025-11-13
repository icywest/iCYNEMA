import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSQLiteContext } from "expo-sqlite";

export default function Home({ route }) {
  const { userId } = route.params;
  const db = useSQLiteContext();
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const u = await db.getFirstAsync(
        "SELECT id, email, firstName, lastName FROM users WHERE id = ?",
        [userId]
      );
      setUser(u);
    })();
  }, [db, userId]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {user?.firstName ? `Hey, ${user.firstName}!` : "Welcome!"}
      </Text>
      <Text style={styles.subtitle}>
        {user?.email ? `Signed in as ${user.email}` : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, alignItems:"center", justifyContent:"center", padding:24 },
  title:{ fontSize:24, fontWeight:"700", marginBottom:8 },
  subtitle:{ fontSize:16, color:"#555" }
});
