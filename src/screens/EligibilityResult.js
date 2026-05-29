import { View, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme/color";

export default function EligibilityResult({ navigation, route }) {

  const { isEligible, reason } = route.params;

  return (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fff",
      padding: 20
    }}>

      {/* RESULT ICON */}
      <Text style={{ fontSize: 60 }}>
        {isEligible ? "✅" : "❌"}
      </Text>

      {/* TITLE */}
      <Text style={{
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 20,
        color: isEligible ? "green" : "red"
      }}>
        {isEligible ? "Eligible" : "Not Eligible"}
      </Text>

      {/* MESSAGE */}
      <Text style={{
        marginTop: 15,
        textAlign: "center",
        color: "gray"
      }}>
        {reason}
      </Text>

      {/* BUTTON */}
      <TouchableOpacity
        style={{
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 10,
          marginTop: 30,
          width: "80%",
          alignItems: "center"
        }}
        onPress={() =>
          navigation.reset({
            index: 0,
            routes: [{ name: "DonorTabs" }],
          })
        }
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Back to Home
        </Text>
      </TouchableOpacity>

    </View>
  );
}