import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";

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
      
  <Image
  source={require("../assets/images/logo.png")}
  style={{
    width: 220,
    height: 220,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 25,
  }}

/>
      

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