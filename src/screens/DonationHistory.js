import { View, Text } from "react-native";
import { donations } from "../data/donations";
import { colors } from "../theme/color";

export default function DonationHistory() {
  return (
    <View style={{
      flex: 1,
      padding: 15,
      backgroundColor: "#f5f5f5"
    }}>

      <Text style={{
        fontSize: 22,
        fontWeight: "bold",
        color: colors.primary
      }}>
        🩸 Donation History
      </Text>

      {donations.length === 0 ? (
        <Text style={{ marginTop: 20, color: "gray" }}>
          No donations yet
        </Text>
      ) : (
        donations.map(item => (
          <View
            key={item.id}
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 12,
              marginTop: 15,
              elevation: 2
            }}
          >
            <Text style={{ fontWeight: "bold" }}>
              {item.hospital}
            </Text>

            <Text>Patient: {item.patientName}</Text>
            <Text>Blood: {item.bloodGroup}</Text>

            <Text style={{ color: "gray" }}>
              Date: {item.date}
            </Text>
          </View>
        ))
      )}

    </View>
  );
}