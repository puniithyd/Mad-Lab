import { View, Text, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { getRequests } from "../../api/requests";
import { colors } from "../../theme/color";

export default function AcceptedRequests() {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getRequests();
    setData(res.filter(r => r.status === "accepted"));
  };

  return (
    <FlatList
      contentContainerStyle={{ padding: 15, backgroundColor: "#f5f5f5" }}
      data={data}
      keyExtractor={(item) => item.$id}
      renderItem={({ item }) => (
        <View style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 15,
          marginBottom: 15,
          elevation: 3
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: "bold",
            color: colors.primary
          }}>
            {item.patientName}
          </Text>

          <Text>Blood: {item.bloodGroup}</Text>

          <Text style={{
            marginTop: 10,
            color: "green",
            fontWeight: "bold"
          }}>
            ✅ Accepted
          </Text>

          {/* DONOR INFO */}
          <View style={{
            marginTop: 10,
            padding: 10,
            backgroundColor: "#e8f5e9",
            borderRadius: 10
          }}>
            <Text style={{ fontWeight: "bold" }}>
              Donor Details
            </Text>
            <Text>Name: {item.donorName}</Text>
            <Text>Blood: {item.donorBlood}</Text>
            <Text>Phone: {item.donorPhone}</Text>
          </View>
        </View>
      )}
    />
  );
}