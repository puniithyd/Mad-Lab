import {  Text, ScrollView } from "react-native";
import { colors } from "../../theme/color";

export default function Review({ route }) {

  const { formData } = route.params;

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>

      <Text style={{
        fontSize: 22,
        fontWeight: "bold",
        color: colors.primary
      }}>
        Review Details
      </Text>

      {/* PERSONAL */}
      <Text style={section}>👤 Personal Info</Text>
      <Text>Name: {formData.name}</Text>
      <Text>Age: {formData.age}</Text>
      <Text>Phone: {formData.phone}</Text>
      <Text>Blood Group: {formData.bloodType}</Text>

      {/* HEALTH */}
      <Text style={section}>🩺 Health</Text>
      <Text>Feeling Well: {formData.feelingWell}</Text>
      <Text>Slept Well: {formData.sleep}</Text>
      <Text>Ate Recently: {formData.eaten}</Text>

      {/* MEDICAL */}
      <Text style={section}>📋 Medical</Text>
      <Text>Antibiotics: {formData.antibiotics}</Text>
      <Text>Disease: {formData.disease}</Text>
      <Text>Surgery: {formData.surgery}</Text>

      {/* RISK */}
      <Text style={section}>⚠️ Risk</Text>
      <Text>Smoking: {formData.smoking}</Text>
      <Text>Alcohol: {formData.alcohol}</Text>
      <Text>Tattoo: {formData.tattoo}</Text>
      <Text>Medication: {formData.medication}</Text>
      <Text>Fever: {formData.fever}</Text>

    </ScrollView>
  );
}

const section = {
  marginTop: 20,
  fontWeight: "bold",
  fontSize: 16
};