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

function PendingStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HospitalHome"
        component={HospitalHome}
        options={{ title: "Pending Requests" }}
      />

      <Stack.Screen
        name="CreateRequest"
        component={CreateRequest}
        options={{ title: "Create Request" }}
      />
    </Stack.Navigator>
  );
}

export default function HospitalTabs({ route }) {
  const user = route.params?.user || {};

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Pending"
        component={PendingStack}
      />

      <Tab.Screen
        name="Accepted"
        component={AcceptedRequests}
      />

      <Tab.Screen name="Profile">
        {(props) => (
          <HospitalProfile
            {...props}
            user={user}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}