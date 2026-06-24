import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";
import { acceptRequest } from "../../api/requests";
import { addDonation } from "../../data/donations";

export default function Step4({ navigation, route }) {
  const { formData, requestId, requestData, user } = route.params;

  const [smoking, setSmoking] = useState(null);
  const [alcohol, setAlcohol] = useState(null);
  const [partners, setPartners] = useState(null);
  const [recentSurgery, setRecentSurgery] = useState(null);

  const compatibility = {
    "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
    "O+": ["O+", "A+", "B+", "AB+"],
    "A-": ["A-", "A+", "AB-", "AB+"],
    "A+": ["A+", "AB+"],
    "B-": ["B-", "B+", "AB-", "AB+"],
    "B+": ["B+", "AB+"],
    "AB-": ["AB-", "AB+"],
    "AB+": ["AB+"],
  };

  const normalize = (value) =>
    value?.toString().trim().toUpperCase();

  const isCompatible = (donor, required) =>
    compatibility[donor]?.includes(required);

  const YesNo = (label, value, setValue) => (
    <View style={{ marginTop: 20 }}>
      <Text>{label}</Text>

      <View style={{ flexDirection: "row", marginTop: 10 }}>
        <TouchableOpacity
          onPress={() => setValue(true)}
          style={[btnYN, value === true && active]}
        >
          <Text style={value === true ? txtActive : txt}>Yes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setValue(false)}
          style={[btnYN, value === false && active]}
        >
          <Text style={value === false ? txtActive : txt}>No</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleSubmit = async () => {
    if (
      smoking === null ||
      alcohol === null ||
      partners === null ||
      recentSurgery === null
    ) {
      alert("Answer all questions");
      return;
    }

    const donorBlood = normalize(formData?.bloodType);
    const reqBlood = normalize(requestData?.bloodGroup);

    if (!donorBlood || !reqBlood) {
      alert("Blood group missing");
      return;
    }

    if (!isCompatible(donorBlood, reqBlood)) {
      navigation.navigate("EligibilityResult", {
        isEligible: false,
        reason: `Not compatible (${donorBlood} to ${reqBlood})`,
      });
      return;
    }

    const failedHealthCheck =
      formData.feelingWell === false ||
      formData.ateFood === false ||
      formData.sleptWell === false ||
      formData.antibiotics ||
      formData.disease ||
      formData.surgery ||
      formData.donation ||
      smoking ||
      alcohol ||
      partners ||
      recentSurgery;

    if (failedHealthCheck) {
      navigation.navigate("EligibilityResult", {
        isEligible: false,
        reason: "Failed health criteria",
      });
      return;
    }

    try {
      await acceptRequest(requestId, {
  donorName: formData.name,
  donorBlood: donorBlood,
  donorPhone: formData.phone,
  acceptedByDonorId: user?.userId || "",
});
      addDonation({
        hospital: requestData.hospital,
        patientName: requestData.patientName,
        bloodGroup: requestData.bloodGroup,
      });

      navigation.navigate("EligibilityResult", {
        isEligible: true,
        reason: "Eligible! Hospital notified.",
      });
    } catch (err) {
      console.log("STEP4 SUBMIT ERROR:", err);
      alert(err.message || "Submit failed");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          color: colors.primary,
        }}
      >
        Step 4: Final Check
      </Text>

      {YesNo("Do you smoke?", smoking, setSmoking)}
      {YesNo("Do you drink alcohol?", alcohol, setAlcohol)}
      {YesNo("Multiple partners?", partners, setPartners)}
      {YesNo("Recent surgery?", recentSurgery, setRecentSurgery)}

      <TouchableOpacity style={submitBtn} onPress={handleSubmit}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Submit
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const btnYN = {
  flex: 1,
  padding: 12,
  backgroundColor: "#eee",
  borderRadius: 10,
  marginRight: 10,
  alignItems: "center",
};

const active = {
  backgroundColor: "#D32F2F",
};

const txt = {
  color: "#000",
};

const txtActive = {
  color: "#fff",
};

const submitBtn = {
  marginTop: 40,
  backgroundColor: "#D32F2F",
  padding: 15,
  borderRadius: 10,
  alignItems: "center",
};