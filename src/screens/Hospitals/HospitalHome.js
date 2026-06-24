import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Query } from "appwrite";
import { colors } from "../../theme/color";
import { hospitalLogos } from "../../data/hospitalLogos";

import {
  account,
  databases,
  DATABASE_ID,
  REQUESTS_COLLECTION_ID,
} from "../../config/appwrite";

export default function HospitalHome({ navigation }) {
  const [data, setData] = useState([]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const load = async () => {
    try {
      const currentUser = await account.get();

      const res = await databases.listDocuments(
        DATABASE_ID,
        REQUESTS_COLLECTION_ID,
        [
          Query.equal("status", "pending"),
          Query.equal("hospitalUserId", currentUser.$id),
        ]
      );

      setData(res.documents);
    } catch (e) {
      console.log("HOSPITAL HOME ERROR:", e);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View style={{ padding: 15 }}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            color: colors.primary,
          }}
        >
          Pending Requests
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate("CreateRequest")}
        style={{
          backgroundColor: colors.primary,
          marginHorizontal: 15,
          marginBottom: 15,
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          + Create Blood Request
        </Text>
      </TouchableOpacity>

      <FlatList
        contentContainerStyle={{ padding: 15, flexGrow: 1 }}
        data={data}
        keyExtractor={(item) => item.$id}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: "gray", marginTop: 20 }}>
            No pending requests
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
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Image
              source={
                hospitalLogos[item.hospital] ||
                require("../../assets/images/hospital.png")
              }
              resizeMode="contain"
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                marginRight: 12,
              }}
            />

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 16,
                  color: colors.primary,
                }}
              >
                {item.patientName}
              </Text>

              <Text>Hospital: {item.hospital}</Text>
              <Text>Blood: {item.bloodGroup}</Text>
              <Text>Location: {item.location}</Text>

              <Text
                style={{
                  marginTop: 5,
                  color: "orange",
                  fontWeight: "bold",
                }}
              >
                Status: Pending
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}