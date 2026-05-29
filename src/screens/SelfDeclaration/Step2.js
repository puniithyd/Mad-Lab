import { ScrollView, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import YesNoQuestion from "../../components/YesNoQuestion";
import { colors } from "../../theme/color";

export default function Step2({ navigation, route }) {
  const { formData, requestId, requestData, user } = route.params;

  const [feelingWell, setFeelingWell] = useState(null);
  const [ateFood, setAteFood] = useState(null);
  const [sleptWell, setSleptWell] = useState(null);

  const handleNext = () => {
    if (feelingWell === null || ateFood === null || sleptWell === null) {
      alert("Please answer all questions");
      return;
    }

    navigation.navigate("Step3", {
      formData: { ...formData, feelingWell, ateFood, sleptWell },
      requestId,
      requestData,
      user
    });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
        Step 2: Wellness Check
      </Text>

      <YesNoQuestion label="Are you feeling well today?" value={feelingWell} setValue={setFeelingWell} />
      <YesNoQuestion label="Have you eaten food recently?" value={ateFood} setValue={setAteFood} />
      <YesNoQuestion label="Did you sleep well last night?" value={sleptWell} setValue={setSleptWell} />

      <TouchableOpacity style={btn} onPress={handleNext}>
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
