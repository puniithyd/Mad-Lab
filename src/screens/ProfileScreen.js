import { View, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme/color";
import { donorProfile } from "../data/donor";

export default function ProfileScreen({ navigation, route }) {

  const user = route.params?.user;

  return (
    <View style={{
      flex: 1,
      padding: 20,
      backgroundColor: "#f5f5f5",
      justifyContent: "center"
    }}>

      {/* USER INFO */}
      <View style={{
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 15,
        elevation: 3
      }}>
        <Text style={{
          fontSize: 20,
          fontWeight: "bold",
          color: colors.primary
        }}>
          👤 Profile
        </Text>

        <Text style={{ marginTop: 10 }}>
          Name: {user?.name || "N/A"}
        </Text>

        <Text>
          Blood Group: {user?.blood || "N/A"}
        </Text>

        <Text>
          Phone: {user?.phone || "N/A"}
        </Text>
      </View>

      {/* LOGOUT BUTTON */}
      <TouchableOpacity
  onPress={() => {

    donorProfile.name = "";
    donorProfile.phone = "";
    donorProfile.blood = "";
    donorProfile.image = "";

    navigation.reset({
      index: 0,
      routes: [{ name: "Landing" }]
    });
  }}
>
  <Text>Logout</Text>
</TouchableOpacity>

    </View>
  );
}