import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Home from "../screens/Home.jsx";
import Movies from "../screens/Movies.jsx";
import ProfileScreen from "../screens/ProfileScreen.jsx";

const Tab = createBottomTabNavigator();

export default function MainTabs({ route }) {
  const { userId } = route?.params ?? {};

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#888",
        tabBarLabelStyle: { fontSize: 12 },
        tabBarStyle: { height: 60, paddingBottom: 6 },
        tabBarIcon: ({ focused, color, size }) => {
          let name = "home";
          if (route.name === "Home") name = focused ? "home" : "home-outline";
          if (route.name === "Movies") name = focused ? "film" : "film-outline";
          if (route.name === "Profile") name = focused ? "person" : "person-outline";
          return <Ionicons name={name} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} initialParams={{ userId }} />
      <Tab.Screen name="Movies" component={Movies} initialParams={{ userId }} />
      <Tab.Screen name="Profile" component={ProfileScreen} initialParams={{ userId }} />
    </Tab.Navigator>
  );
}
