import { View, Text, FlatList, Image } from "react-native";
import { useEffect, useState } from "react";
import { Query } from "appwrite";
import { colors } from "../../theme/color";
import { hospitalLogos } from "../../data/hospitalLogos";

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
    try {
      const currentUser = await account.get();

      const res = await databases.listDocuments(
        DATABASE_ID,
        REQUESTS_COLLECTION_ID,
        [Query.equal("hospitalUserId", currentUser.$id)]
      );

      setData(res.documents);
    } catch (err) {
      console.log("ACCEPTED REQUESTS ERROR:", err);
      alert(err.message || "Failed to load requests");
    }
  };

  const renderItem = ({ item }) => {
    const logo =
      hospitalLogos[item.hfrId?.trim()] ||
      require("../../assets/images/hospital.jpg");

    return (
      <View style={card}>
        <Image source={logo} resizeMode="contain" style={logoStyle} />

        <Text style={patientName}>{item.patientName}</Text>

        <Text style={text}>Blood: {item.bloodGroup}</Text>
        <Text style={text}>Location: {item.location}</Text>

        <Text
          style={{
            marginTop: 8,
            color: item.status === "accepted" ? "green" : "orange",
            fontWeight: "bold",
          }}
        >
          Status: {item.status}
        </Text>

        {item.status === "accepted" && (
          <View style={donorBox}>
            <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
              Donor Details
            </Text>
            <Text>Name: {item.donorName || "Not available"}</Text>
            <Text>Blood: {item.donorBlood || "Not available"}</Text>
            <Text>Phone: {item.donorPhone || "Not available"}</Text>
          </View>
        )}
      </View>
    );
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
          No hospital history found
        </Text>
      }
      renderItem={renderItem}
    />
  );
}

const card = {
  backgroundColor: "#fff",
  padding: 15,
  borderRadius: 15,
  marginBottom: 15,
  elevation: 3,
};

const logoStyle = {
  width: "100%",
  height: 90,
  borderRadius: 10,
  backgroundColor: "#fff",
  marginBottom: 10,
};

const patientName = {
  fontWeight: "bold",
  color: colors.primary,
  fontSize: 16,
};

const text = {
  marginTop: 4,
};

const donorBox = {
  marginTop: 10,
  padding: 10,
  backgroundColor: "#e8f5e9",
  borderRadius: 10,
};