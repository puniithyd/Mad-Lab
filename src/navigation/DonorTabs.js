import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";

import DonorHome from "../screens/DonorHome";
import DonationHistory from "../screens/DonationHistory";
import DonorProfile from "../screens/DonorProfile";

const Tab = createBottomTabNavigator();

export default function DonorTabs({ route }) {

  const user = route.params?.user;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#D32F2F",
        tabBarStyle: {
          height: 60,
          paddingBottom: 5
        }
      }}
    >

      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={DonorHome}
        initialParams={{ user }}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text style={{
              color: focused ? "#D32F2F" : "gray",
              fontWeight: "bold"
            }}>
              🏠 Home
            </Text>
          )
        }}
      />

      {/* HISTORY */}
      <Tab.Screen
        name="History"
        component={DonationHistory}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text style={{
              color: focused ? "#D32F2F" : "gray",
              fontWeight: "bold"
            }}>
              📜 History
            </Text>
          )
        }}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={DonorProfile}
        initialParams={{ user }}
        options={{
          tabBarLabel: ({ focused }) => (
            <Text style={{
              color: focused ? "#D32F2F" : "gray",
              fontWeight: "bold"
            }}>
              👤 Profile
            </Text>
          )
        }}
      />

    </Tab.Navigator>
  );
}
