import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";
import { acceptRequest } from "../../api/requests";
import { addDonation } from "../../data/donations";

export default function Step4({ navigation, route }) {
  const { formData, requestId, requestData, user } = route.params;

  const [answers, setAnswers] = useState({
    doctorAdvisedNo: null,
    seriousIllness: null,
    confirmInfo: null,
  });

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

  const normalize = (value) => value?.toString().trim().toUpperCase();

  const isCompatible = (donor, required) =>
    compatibility[donor]?.includes(required);

  const selectAnswer = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const checkFailure = () => {
    const rules = [
      { value: formData?.step1?.ageEligible, bad: "no", reason: "Age must be between 18 and 65 years." },
      { value: formData?.step1?.weightEligible, bad: "no", reason: "Weight must be at least 50 kg." },
      { value: formData?.step1?.eatenMeal, bad: "no", reason: "Donor should eat properly before donation." },
      { value: formData?.step1?.sleptWell, bad: "no", reason: "Donor should have proper sleep before donation." },

      { value: formData?.step2?.feelingHealthy, bad: "no", reason: "Donor is not feeling healthy today." },
      { value: formData?.step2?.feverColdCough, bad: "yes", reason: "Donor has fever, cold, cough, or infection." },
      { value: formData?.step2?.takingMedicine, bad: "yes", reason: "Donor is taking antibiotics or strong medication." },
      { value: formData?.step2?.alcoholConsumed, bad: "yes", reason: "Donor consumed alcohol in the last 24 hours." },

      { value: formData?.step3?.recentDonation, bad: "yes", reason: "Donor donated blood in the last 3 months." },
      { value: formData?.step3?.recentSurgery, bad: "yes", reason: "Donor had surgery recently." },
      { value: formData?.step3?.recentTattoo, bad: "yes", reason: "Donor had tattoo or piercing recently." },
      { value: formData?.step3?.seriousDisease, bad: "yes", reason: "Donor has serious disease or illness." },

      { value: answers.doctorAdvisedNo, bad: "yes", reason: "Doctor has advised donor not to donate blood." },
      { value: answers.seriousIllness, bad: "yes", reason: "Donor is suffering from serious illness." },
      { value: answers.confirmInfo, bad: "no", reason: "Donor did not confirm the information." },
    ];

    return rules.find((rule) => rule.value === rule.bad);
  };

  const handleSubmit = async () => {
    const unanswered = Object.values(answers).some((value) => value === null);

    if (unanswered) {
      alert("Please answer all questions");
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

    const failure = checkFailure();

    if (failure) {
      navigation.navigate("EligibilityResult", {
        isEligible: false,
        reason: failure.reason,
      });
      return;
    }

    try {
      await acceptRequest(requestId, {
        donorName: formData.name,
        donorBlood: donorBlood,
        donorPhone: formData.phone,
        acceptedByDonorId: user?.userId || user?.$id || "",
      });

      addDonation({
        hospital: requestData.hospital,
        patientName: requestData.patientName,
        bloodGroup: requestData.bloodGroup,
      });

      navigation.navigate("EligibilityResult", {
        isEligible: true,
        reason: "Eligible! Hospital notified.",
        acceptedRequestId: requestId,
      });
    } catch (err) {
      console.log("STEP4 SUBMIT ERROR:", err);
      alert(err.message || "Submit failed");
    }
  };

  const Question = ({ title, answerKey, safeAnswer }) => {
    const yesSelected = answers[answerKey] === "yes";
    const noSelected = answers[answerKey] === "no";

    const yesColor = safeAnswer === "yes" ? "#2e7d32" : "#d32f2f";
    const noColor = safeAnswer === "no" ? "#2e7d32" : "#d32f2f";

    return (
      <View style={questionCard}>
        <Text style={questionText}>{title}</Text>

        <View style={optionRow}>
          <TouchableOpacity
            onPress={() => selectAnswer(answerKey, "yes")}
            style={[
              optionBtn,
              yesSelected && { backgroundColor: yesColor },
            ]}
          >
            <Text style={[optionText, yesSelected && { color: "#fff" }]}>
              Yes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => selectAnswer(answerKey, "no")}
            style={[
              optionBtn,
              noSelected && { backgroundColor: noColor },
            ]}
          >
            <Text style={[optionText, noSelected && { color: "#fff" }]}>
              No
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
          Step 4: Final Declaration
        </Text>

        <Question
          title="Have you ever been advised by a doctor not to donate blood?"
          answerKey="doctorAdvisedNo"
          safeAnswer="no"
        />

        <Question
          title="Are you currently suffering from any serious illness?"
          answerKey="seriousIllness"
          safeAnswer="no"
        />

        <Question
          title="Do you confirm that all information provided is correct?"
          answerKey="confirmInfo"
          safeAnswer="yes"
        />

        <TouchableOpacity style={submitBtn} onPress={handleSubmit}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Submit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const questionCard = {
  marginTop: 18,
  backgroundColor: "#f8f8f8",
  padding: 15,
  borderRadius: 12,
};

const questionText = {
  fontSize: 16,
  fontWeight: "bold",
  color: "#222",
};

const optionRow = {
  flexDirection: "row",
  marginTop: 12,
};

const optionBtn = {
  flex: 1,
  padding: 13,
  borderRadius: 10,
  backgroundColor: "#eee",
  alignItems: "center",
  marginRight: 8,
};

const optionText = {
  fontWeight: "bold",
  color: "#333",
};

const submitBtn = {
  marginTop: 40,
  backgroundColor: "#D32F2F",
  padding: 15,
  borderRadius: 10,
  alignItems: "center",
  marginBottom: 30,
};