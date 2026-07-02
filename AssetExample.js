import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { UserProvider } from "./context/UserContext";

import Home from "./screens/home";
import Games from "./screens/games";
import Profile from "./screens/perfil";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      {/* UserProvider fica por fora do navigator para que TODAS as telas
          (Home, Games, Profile e o próprio Navbar) consigam acessar
          nome, foto e reviews do usuário através do hook useUser(). */}
      <UserProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false, // já temos nosso próprio Navbar dentro das telas
            }}
          >
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Games" component={Games} />
            <Stack.Screen name="Profile" component={Profile} />
          </Stack.Navigator>
        </NavigationContainer>
      </UserProvider>
    </SafeAreaProvider>
  );
}
