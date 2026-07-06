import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";

export default function Step3({ navigation, route }) {
  const { formData, requestId, requestData, user } = route.params;

  const [answers, setAnswers] = useState({
    recentDonation: null,
    recentSurgery: null,
    recentTattoo: null,
    seriousDisease: null,
  });

  const selectAnswer = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleNext = () => {
    const unanswered = Object.values(answers).some(
      (value) => value === null
    );

    if (unanswered) {
      alert("Please answer all questions");
      return;
    }

    navigation.navigate("Step4", {
      formData: {
        ...formData,
        step3: answers,
      },
      requestId,
      requestData,
      user,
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
            answers[answerKey] === "yes" && {
              backgroundColor: "#2e7d32",
            },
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
            answers[answerKey] === "no" && {
              backgroundColor: "#d32f2f",
            },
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
          Step 3: Medical History
        </Text>

        <Question
          title="Have you donated blood in the last 3 months?"
          answerKey="recentDonation"
        />

        <Question
          title="Have you undergone any surgery in the last 6 months?"
          answerKey="recentSurgery"
        />

        <Question
          title="Have you had a tattoo or piercing in the last 6 months?"
          answerKey="recentTattoo"
        />

        <Question
          title="Do you have HIV, Hepatitis, Heart Disease, or any serious illness?"
          answerKey="seriousDisease"
        />

        <TouchableOpacity style={btn} onPress={handleNext}>
          <Text style={btnText}>Next</Text>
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

const btn = {
  backgroundColor: "#D32F2F",
  padding: 15,
  borderRadius: 10,
  marginTop: 40,
  alignItems: "center",
  marginBottom: 30,
};

const btnText = {
  color: "#fff",
  fontWeight: "bold",
};