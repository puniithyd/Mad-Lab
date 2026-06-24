import { View, Text, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { Query } from "appwrite";
import { colors } from "../theme/color";
import { donorProfile } from "../data/donor";
import {
  databases,
  DATABASE_ID,
  REQUESTS_COLLECTION_ID,
} from "../config/appwrite";

export default function DonationHistory() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      if (!donorProfile.userId) {
        setData([]);
        return;
      }

      const res = await databases.listDocuments(
        DATABASE_ID,
        REQUESTS_COLLECTION_ID,
        [
          Query.equal("status", "accepted"),
          Query.equal("acceptedByDonorId", donorProfile.userId),
        ]
      );

      setData(res.documents);
    } catch (error) {
      console.log("DONOR HISTORY ERROR:", error);
      alert(error.message);
    }
  };

  return (
    <FlatList
      contentContainerStyle={{
        padding: 15,
        backgroundColor: "#f5f5f5",
        flexGrow: 1,
      }}
      data={data}
      keyExtractor={(item) => item.$id}
      ListEmptyComponent={
        <Text style={{ textAlign: "center", marginTop: 30, color: "gray" }}>
          No donation history found
        </Text>
      }
      renderItem={({ item }) => (
        <View
          style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 15,
            marginBottom: 15,
            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: colors.primary,
            }}
          >
            {item.hospital}
          </Text>

          <Text>Patient: {item.patientName}</Text>
          <Text>Blood: {item.bloodGroup}</Text>
          <Text>Location: {item.location}</Text>

          <Text
            style={{
              marginTop: 10,
              color: "green",
              fontWeight: "bold",
            }}
          >
            ✅ Donation Accepted
          </Text>

          <Text style={{ marginTop: 5 }}>
            Donor: {item.donorName}
          </Text>
          <Text>Phone: {item.donorPhone}</Text>
        </View>
      )}
    />
  );
}