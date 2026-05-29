import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getRequests } from "../../api/requests";
import { colors } from "../../theme/color";

export default function HospitalHome({ navigation }) {
  const [data, setData] = useState([]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const load = async () => {
    try {
      const res = await getRequests();
      setData(res.filter(r => r.status === "pending"));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>

      {/* HEADER */}
      <View style={{ padding: 15 }}>
        <Text style={{
          fontSize: 22,
          fontWeight: "bold",
          color: colors.primary
        }}>
          Pending Requests
        </Text>
      </View>

      {/* CREATE BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.navigate("CreateRequest")}
        style={{
          backgroundColor: colors.primary,
          marginHorizontal: 15,
          marginBottom: 15,
          padding: 15,
          borderRadius: 12,
          alignItems: "center"
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          + Create Blood Request
        </Text>
      </TouchableOpacity>

      {/* EMPTY STATE */}
      {data.length === 0 && (
        <Text style={{
          textAlign: "center",
          color: "gray",
          marginTop: 20
        }}>
          No pending requests
        </Text>
      )}

      {/* LIST */}
      <FlatList
        contentContainerStyle={{ padding: 15 }}
        data={data}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => (
          <View style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 15,
            marginBottom: 15,
            elevation: 3,
            flexDirection: "row",
            alignItems: "center"
          }}>

            {/* 🏥 HOSPITAL IMAGE */}
            <Image
              source={
                item.hospitalImage
                  ? { uri: item.hospitalImage }
                  : require("../../assets/images/hospital.png")
              }
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                marginRight: 12
              }}
            />

            {/* 📄 DETAILS */}
            <View style={{ flex: 1 }}>
              <Text style={{
                fontWeight: "bold",
                fontSize: 16,
                color: colors.primary
              }}>
                {item.patientName}
              </Text>

              <Text>Blood: {item.bloodGroup}</Text>
              <Text>Location: {item.location}</Text>

              <Text style={{
                marginTop: 5,
                color: "orange",
                fontWeight: "bold"
              }}>
                Status: Pending
              </Text>
            </View>

          </View>
        )}
      />

    </View>
  );
}