import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialIcons } from "@expo/vector-icons";

import DonorHome from "../screens/DonorHome";
import DonationHistory from "../screens/DonationHistory";
import DonorProfile from "../screens/DonorProfile";

const Tab = createBottomTabNavigator();

export default function DonorTabs({ route }) {
  const user = route.params?.user;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#D32F2F",
        tabBarInactiveTintColor: "#777",
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "History") {
            iconName = "history";
          } else if (route.name === "Profile") {
            iconName = "person";
          }

          return (
            <MaterialIcons
              name={iconName}
              size={24}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={DonorHome}
        initialParams={{ user }}
      />

      <Tab.Screen
        name="History"
        component={DonationHistory}
      />

      <Tab.Screen
        name="Profile"
        component={DonorProfile}
        initialParams={{ user }}
      />
    </Tab.Navigator>
  );
}