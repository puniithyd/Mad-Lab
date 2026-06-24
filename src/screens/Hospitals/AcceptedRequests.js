import { View, Text, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { Query } from "appwrite";
import { colors } from "../../theme/color";
import {
  account,
  databases,
  DATABASE_ID,
  REQUESTS_COLLECTION_ID,
} from "../../config/appwrite";

export default function AcceptedRequests() {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const currentUser = await account.get();

    const res = await databases.listDocuments(
      DATABASE_ID,
      REQUESTS_COLLECTION_ID,
      [Query.equal("hospitalUserId", currentUser.$id)]
    );

    setData(res.documents);
  };

  return (
    <FlatList
      contentContainerStyle={{ padding: 15, backgroundColor: "#f5f5f5", flexGrow: 1 }}
      data={data}
      keyExtractor={(item) => item.$id}
      ListEmptyComponent={
        <Text style={{ textAlign: "center", marginTop: 30, color: "gray" }}>
          No hospital history found
        </Text>
      }
      renderItem={({ item }) => (
        <View style={{ backgroundColor: "#fff", padding: 15, borderRadius: 15, marginBottom: 15 }}>
          <Text style={{ fontWeight: "bold", color: colors.primary, fontSize: 16 }}>
            {item.patientName}
          </Text>

          <Text>Blood: {item.bloodGroup}</Text>
          <Text>Location: {item.location}</Text>

          <Text style={{
            marginTop: 8,
            color: item.status === "accepted" ? "green" : "orange",
            fontWeight: "bold"
          }}>
            Status: {item.status}
          </Text>

          {item.status === "accepted" && (
            <View style={{ marginTop: 10, padding: 10, backgroundColor: "#e8f5e9", borderRadius: 10 }}>
              <Text style={{ fontWeight: "bold" }}>Donor Details</Text>
              <Text>Name: {item.donorName}</Text>
              <Text>Blood: {item.donorBlood}</Text>
              <Text>Phone: {item.donorPhone}</Text>
            </View>
          )}
        </View>
      )}
    />
  );
}