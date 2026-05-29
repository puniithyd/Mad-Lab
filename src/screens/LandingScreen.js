import React from "react";
import {
  View,
  Text,
  TouchableOpacity
} from "react-native";

import { colors } from "../theme/color";

export default function LandingScreen({ navigation }) {

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 20
      }}
    >

      <Text
        style={{
          fontSize: 38,
          fontWeight: "bold",
          color: colors.primary
        }}
      >
        BloodConnect
      </Text>

      <Text
        style={{
          marginTop: 15,
          fontSize: 16,
          color: "gray",
          textAlign: "center"
        }}
      >
        Donate blood and save lives ❤️
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("RoleSelect")}
        style={{
          marginTop: 40,
          backgroundColor: colors.primary,
          paddingVertical: 15,
          paddingHorizontal: 40,
          borderRadius: 15
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold"
          }}
        >
          Get Started
        </Text>
      </TouchableOpacity>

    </View>
  );
}