import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "../context/UserContext";

export default function Navbar({ navigation }) {
  const { photoUri } = useUser();

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={styles.logo}>
            BLACK<Text style={styles.logoAccent}>FLAG</Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.rightSide}>
          <TouchableOpacity onPress={() => navigation.navigate("Games")}>
            <Text style={styles.navLink}>Games</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarPlaceholderText}>👤</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#150408",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 12,
  },
  rightSide: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    color: "#e8332c",
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  logoAccent: {
    color: "#fff",
  },
  navLink: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginRight: 16,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#f5a623",
  },
  avatarPlaceholder: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#f5a623",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4a0f1c",
  },
  avatarPlaceholderText: {
    fontSize: 13,
  },
});