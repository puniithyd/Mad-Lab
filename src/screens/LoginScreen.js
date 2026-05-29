import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { colors } from "../theme/color";
import { donorProfile } from "../data/donor";
import { hospitalProfile } from "../data/hospital";

const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

export default function LoginScreen({ navigation, route }) {
  const role = route.params?.role || "donor";
  const isDonor = role === "donor";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [blood, setBlood] = useState("O+");

  const handleLogin = () => {
    if (!name.trim() || !phone.trim()) {
      alert("Please enter name and phone number");
      return;
    }

    if (isDonor) {
      donorProfile.name = name.trim();
      donorProfile.phone = phone.trim();
      donorProfile.blood = blood;
      navigation.replace("DonorTabs", { user: { ...donorProfile } });
      return;
    }

    hospitalProfile.name = name.trim();
    hospitalProfile.phone = phone.trim();
    navigation.replace("HospitalTabs", { user: { ...hospitalProfile } });
  };

  return (
    <ScrollView contentContainerStyle={{
      flexGrow: 1,
      justifyContent: "center",
      backgroundColor: colors.white,
      padding: 20
    }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", color: colors.primary }}>
        {isDonor ? "Donor Login" : "Hospital Login"}
      </Text>

      <Text style={{ color: "gray", marginTop: 8 }}>
        Enter your details to continue
      </Text>

      <TextInput
        placeholder={isDonor ? "Donor Name" : "Hospital Name"}
        value={name}
        onChangeText={setName}
        style={input}
      />

      <TextInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={input}
      />

      {isDonor && (
        <>
          <Text style={{ marginTop: 20, fontWeight: "bold" }}>
            Blood Group
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 10 }}>
            {bloodGroups.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setBlood(item)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  marginRight: 8,
                  marginBottom: 8,
                  backgroundColor: blood === item ? colors.primary : "#fff"
                }}
              >
                <Text style={{
                  color: blood === item ? "#fff" : colors.primary,
                  fontWeight: "bold"
                }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          marginTop: 30,
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 12,
          alignItems: "center"
        }}
      >
        <Text style={{ color: colors.white, fontSize: 16, fontWeight: "bold" }}>
          Login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const input = {
  marginTop: 15,
  backgroundColor: "#fff",
  borderWidth: 1,
  borderColor: "#ddd",
  padding: 12,
  borderRadius: 10
};
