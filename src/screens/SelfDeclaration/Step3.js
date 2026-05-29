import { ScrollView, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import YesNoQuestion from "../../components/YesNoQuestion";
import { colors } from "../../theme/color";

export default function Step3({ navigation, route }) {

  const { formData, requestId, requestData, user } = route.params;

  const [antibiotics, setAntibiotics] = useState(null);
  const [disease, setDisease] = useState(null);
  const [surgery, setSurgery] = useState(null);
  const [donation, setDonation] = useState(null);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>

      <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
        Step 3: Medical History
      </Text>

      <YesNoQuestion label="Taken antibiotics?" value={antibiotics} setValue={setAntibiotics} />
      <YesNoQuestion label="Any disease?" value={disease} setValue={setDisease} />
      <YesNoQuestion label="Any surgery?" value={surgery} setValue={setSurgery} />
      <YesNoQuestion label="Donated recently?" value={donation} setValue={setDonation} />

      <TouchableOpacity
        style={btn}
        onPress={() => {
          navigation.navigate("Step4", {
            formData: { ...formData, antibiotics, disease, surgery, donation },
            requestId,
            requestData,
            user
          });
        }}
      >
        <Text style={btnText}>Next</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const btn = {
  backgroundColor: "#D32F2F",
  padding: 15,
  borderRadius: 10,
  marginTop: 40,
  alignItems: "center"
};

const btnText = { color: "#fff", fontWeight: "bold" };
