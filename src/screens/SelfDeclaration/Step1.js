import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";

export default function Step1({ navigation, route }) {
  const donor = route.params?.user || {};

  const donorName = donor.name || "";
  const donorPhone = donor.phone || "";
  const donorBlood = donor.blood || "O+";

  const [answers, setAnswers] = useState({
    ageEligible: null,
    weightEligible: null,
    eatenMeal: null,
    sleptWell: null,
  });

  const selectAnswer = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleNext = () => {
    const unanswered = Object.values(answers).some((value) => value === null);

    if (unanswered) {
      alert("Please answer all questions");
      return;
    }

    navigation.navigate("Step2", {
      formData: {
        name: donorName,
        phone: donorPhone,
        bloodType: donorBlood,
        step1: answers,
      },
      requestId: route.params.requestId,
      requestData: route.params.requestData,
      user: donor,
    });
  };

  const Question = ({ title, answerKey }) => (
    <View style={questionCard}>
      <Text style={questionText}>{title}</Text>

      <View style={optionRow}>
        <TouchableOpacity
          onPress={() => selectAnswer(answerKey, "yes")}
          style={[
            optionBtn,
            answers[answerKey] === "yes" && { backgroundColor: "#2e7d32" },
          ]}
        >
          <Text
            style={[
              optionText,
              answers[answerKey] === "yes" && { color: "#fff" },
            ]}
          >
            Yes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => selectAnswer(answerKey, "no")}
          style={[
            optionBtn,
            answers[answerKey] === "no" && { backgroundColor: "#d32f2f" },
          ]}
        >
          <Text
            style={[
              optionText,
              answers[answerKey] === "no" && { color: "#fff" },
            ]}
          >
            No
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
          Step 1: Basic Eligibility
        </Text>

        <View style={card}>
          <Text style={label}>Full Name</Text>
          <Text style={value}>{donorName || "Not available"}</Text>

          <Text style={label}>Phone Number</Text>
          <Text style={value}>{donorPhone || "Not available"}</Text>

          <Text style={label}>Blood Group</Text>
          <Text style={[value, { color: colors.primary }]}>{donorBlood}</Text>
        </View>

        <Question
          title="Are you between 18 and 65 years old?"
          answerKey="ageEligible"
        />

        <Question
          title="Is your weight 50 kg or above?"
          answerKey="weightEligible"
        />

        <Question
          title="Have you eaten a proper meal in the last 4 hours?"
          answerKey="eatenMeal"
        />

        <Question
          title="Did you sleep at least 6 hours last night?"
          answerKey="sleptWell"
        />

        <TouchableOpacity style={btn} onPress={handleNext}>
          <Text style={btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const card = {
  marginTop: 20,
  backgroundColor: "#f8f8f8",
  padding: 15,
  borderRadius: 12,
};

const label = {
  marginTop: 10,
  color: "#777",
  fontSize: 14,
};

const value = {
  fontSize: 16,
  fontWeight: "bold",
  color: "#222",
};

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

const btn = {
  marginTop: 30,
  backgroundColor: "#D32F2F",
  padding: 15,
  borderRadius: 10,
  alignItems: "center",
  marginBottom: 30,
};

const btnText = { color: "#fff", fontWeight: "bold" };