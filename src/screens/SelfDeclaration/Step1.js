import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";

export default function Step1({ navigation, route }) {

  const donor = route.params?.user || {};
  const donorBlood = donor.blood || "O+";

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>

      <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
        Step 1: Basic Details
      </Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={input}
      />

      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        style={input}
      />

      <TextInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={input}
      />

      {/* ✅ BLOOD AUTO */}
      <Text style={{ marginTop: 15 }}>
        Blood Group: <Text style={{ fontWeight: "bold", color: colors.primary }}>
          {donorBlood}
        </Text>
      </Text>

      <TouchableOpacity
        style={btn}
        onPress={() =>
          navigation.navigate("Step2", {
            formData: {
              name,
              age,
              phone,
              bloodType: donorBlood
            },
            requestId: route.params.requestId,
            requestData: route.params.requestData,
            user: donor
          })
        }
      >
        <Text style={btnText}>Next</Text>
      </TouchableOpacity>

    </View>
  );
}

const input = {
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 10,
  padding: 12,
  marginTop: 15
};

const btn = {
  marginTop: 30,
  backgroundColor: "#D32F2F",
  padding: 15,
  borderRadius: 10,
  alignItems: "center"
};

const btnText = { color: "#fff", fontWeight: "bold" };