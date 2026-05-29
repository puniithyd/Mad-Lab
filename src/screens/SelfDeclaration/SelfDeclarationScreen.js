import { View, Text, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";

export default function SelfDeclarationScreen() {

  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    feelingWell: null,
    sleep: null,
    alcohol: null,
    antibiotics: null,
    disease: null,
    donationRecent: null,
    surgery: null,
    tattoo: null,
    hivRisk: null,
  });

  const setValue = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const isRisky =
    form.alcohol === "Yes" ||
    form.disease === "Yes" ||
    form.hivRisk === "Yes" ||
    form.feelingWell === "No";

  const YesNo = ({ label, field }) => (
    <View style={{ marginTop: 10 }}>
      <Text>{label}</Text>

      <View style={{ flexDirection: "row", marginTop: 5 }}>
        <TouchableOpacity
          style={btnStyle(form[field] === "Yes")}
          onPress={() => setValue(field, "Yes")}
        >
          <Text style={txtStyle(form[field] === "Yes")}>Yes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={btnStyle(form[field] === "No")}
          onPress={() => setValue(field, "No")}
        >
          <Text style={txtStyle(form[field] === "No")}>No</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, padding: 15, backgroundColor: "#fff" }}>

      <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
        Self Declaration Form
      </Text>

      {/* PERSONAL */}
      <Text style={section}>Personal Details</Text>

      <TextInput placeholder="Full Name" style={input} onChangeText={(t) => setValue("name", t)} />
      <TextInput placeholder="Age" style={input} keyboardType="numeric" onChangeText={(t) => setValue("age", t)} />
      <TextInput placeholder="Phone" style={input} keyboardType="phone-pad" onChangeText={(t) => setValue("phone", t)} />

      {/* BASIC HEALTH */}
      <Text style={section}>Basic Health</Text>

      <YesNo label="Do you feel well today?" field="feelingWell" />
      <YesNo label="Did you sleep well last night?" field="sleep" />
      <YesNo label="Have you eaten in last 4 hours?" field="eaten" />

      {/* MEDICAL */}
      <Text style={section}>Medical History</Text>

      <YesNo label="Taken antibiotics in last 14 days?" field="antibiotics" />
      <YesNo label="Any serious disease?" field="disease" />
      <YesNo label="Blood donation in last 3 months?" field="donationRecent" />
      <YesNo label="Any surgery in last 6 months?" field="surgery" />
      <YesNo label="Tattoo or piercing in last 1 year?" field="tattoo" />

      {/* RISK */}
      <Text style={section}>Risk Behaviour</Text>

      <YesNo label="Risk of HIV / unsafe exposure?" field="hivRisk" />

      {/* WARNING */}
      {isRisky && (
        <View style={{
          backgroundColor: "#ffebee",
          padding: 15,
          borderRadius: 10,
          marginTop: 20
        }}>
          <Text style={{ color: "red", fontWeight: "bold" }}>
            ⚠️ You may NOT be eligible to donate. Please consult hospital.
          </Text>
        </View>
      )}

      {/* SUBMIT */}
      <TouchableOpacity
        style={{
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 10,
          marginTop: 30,
          alignItems: "center"
        }}
        onPress={() => alert("Form Submitted")}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Submit
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const input = {
  borderWidth: 1,
  borderColor: "#ddd",
  padding: 12,
  borderRadius: 10,
  marginTop: 10
};

const section = {
  fontWeight: "bold",
  marginTop: 20,
  fontSize: 16
};

const btnStyle = (active) => ({
  backgroundColor: active ? "#D32F2F" : "#eee",
  padding: 10,
  borderRadius: 8,
  marginRight: 10,
  marginTop: 5
});

const txtStyle = (active) => ({
  color: active ? "#fff" : "#000"
});