import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LandingScreen from "../screens/LandingScreen";
import RoleSelectScreen from "../screens/RoleSelectScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import DonorTabs from "./DonorTabs";
import HospitalTabs from "./HospitalTabs";

import Step1 from "../screens/SelfDeclaration/Step1";
import Step2 from "../screens/SelfDeclaration/Step2";
import Step3 from "../screens/SelfDeclaration/Step3";
import Step4 from "../screens/SelfDeclaration/Step4";

import EligibilityResult from "../screens/EligibilityResult";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (
    <NavigationContainer>

      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >

        {/* HOME PAGE */}
        <Stack.Screen
          name="Landing"
          component={LandingScreen}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
        />

        {/* ROLE SELECTION */}
        <Stack.Screen
          name="RoleSelect"
          component={RoleSelectScreen}
        />

        {/* LOGIN PAGE */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        {/* DONOR APP */}
        <Stack.Screen
          name="DonorTabs"
          component={DonorTabs}
        />

        {/* HOSPITAL APP */}
        <Stack.Screen
          name="HospitalTabs"
          component={HospitalTabs}
        />

        {/* SELF DECLARATION */}
        <Stack.Screen name="Step1" component={Step1} />
        <Stack.Screen name="Step2" component={Step2} />
        <Stack.Screen name="Step3" component={Step3} />
        <Stack.Screen name="Step4" component={Step4} />

        {/* RESULT */}
        <Stack.Screen
          name="EligibilityResult"
          component={EligibilityResult}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}