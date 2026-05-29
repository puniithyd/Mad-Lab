import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// SCREENS
import HospitalHome from "../screens/Hospitals/HospitalHome";
import CreateRequest from "../screens/Hospitals/CreateRequest";
import AcceptedRequests from "../screens/Hospitals/AcceptedRequests";
import HospitalProfile from "../screens/Hospitals/HospitalProfile";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


// ✅ STACK FOR PENDING (IMPORTANT FIX)
function PendingStack() {
  return (
    <Stack.Navigator>

      {/* Pending list */}
      <Stack.Screen
        name="HospitalHome"
        component={HospitalHome}
        options={{ title: "Pending Requests" }}
      />

      {/* Create Request screen */}
      <Stack.Screen
        name="CreateRequest"
        component={CreateRequest}
        options={{ title: "Create Request" }}
      />

    </Stack.Navigator>
  );
}


// ✅ MAIN TABS
export default function HospitalTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>

      {/* PENDING */}
      <Tab.Screen
        name="Pending"
        component={PendingStack}
      />

      {/* ACCEPTED */}
      <Tab.Screen
        name="Accepted"
        component={AcceptedRequests}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={HospitalProfile}
      />

    </Tab.Navigator>
  );
}