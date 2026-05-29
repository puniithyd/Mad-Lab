import { View, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme/color";

export default function RoleSelectScreen({ navigation }) {
  return (
    <View style={{
      flex: 1,
      backgroundColor: colors.white,
      padding: 20,
      justifyContent: "center"
    }}>
      <View style={{ alignItems: "center", marginBottom: 30 }}>
        <Text style={{
          fontSize: 26,
          fontWeight: "bold",
          color: colors.primary
        }}>
          BloodConnect
        </Text>

        <Text style={{ color: "gray", marginTop: 5 }}>
          Save lives by donating blood
        </Text>
      </View>

      <Text style={{
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 20,
        textAlign: "center"
      }}>
        Select Your Role
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: colors.primary,
          padding: 20,
          borderRadius: 15,
          marginBottom: 15,
          elevation: 3
        }}
        onPress={() => navigation.navigate("Login", { role: "donor" })}
      >
        <Text style={{
          color: colors.white,
          fontSize: 18,
          fontWeight: "bold"
        }}>
          Donor
        </Text>

        <Text style={{ color: "#fce4ec", marginTop: 5 }}>
          Donate blood and help patients
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 15,
          borderWidth: 1,
          borderColor: colors.primary,
          elevation: 3
        }}
        onPress={() => navigation.navigate("Login", { role: "hospital" })}
      >
        <Text style={{
          color: colors.primary,
          fontSize: 18,
          fontWeight: "bold"
        }}>
          Hospital
        </Text>

        <Text style={{ color: "gray", marginTop: 5 }}>
          Request blood from donors
        </Text>
      </TouchableOpacity>
    </View>
  );
}
