import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="light" />
      <Drawer
        screenOptions={{
          headerStyle: { backgroundColor: "#1a1a2e" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "700", fontSize: 18 },
          drawerStyle: { backgroundColor: "#1a1a2e", width: 280 },
          drawerActiveTintColor: "#e94560",
          drawerInactiveTintColor: "#a0a0b8",
          drawerLabelStyle: { fontSize: 16, fontWeight: "600", marginLeft: -8 },
          drawerItemStyle: { borderRadius: 8, paddingVertical: 2 },
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            title: "Workstation",
            drawerLabel: "Workstation",
          }}
        />
        <Drawer.Screen
          name="sharesync"
          options={{
            title: "ShareSync",
            drawerLabel: "ShareSync",
          }}
        />
        <Drawer.Screen
          name="smart-compute"
          options={{
            title: "Smart Compute",
            drawerLabel: "Smart Compute",
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
