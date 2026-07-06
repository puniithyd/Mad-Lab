import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

import { Query } from "appwrite";
import { colors } from "../../theme/color";
import { hospitalProfile } from "../../data/hospital";
import { hospitalLogos } from "../../data/hospitalLogos";

import {
  account,
  databases,
  DATABASE_ID,
  HOSPITAL_COLLECTION_ID,
} from "../../config/appwrite";

export default function HospitalProfile({ navigation }) {
  const [hospital, setHospital] = useState({
    hospitalName: "Loading...",
    email: "",
    hfrId: "",
  });

  useEffect(() => {
    fetchHospitalProfile();
  }, []);

  const fetchHospitalProfile = async () => {
    try {
      const currentUser = await account.get();

      const hospitalData = await databases.listDocuments(
        DATABASE_ID,
        HOSPITAL_COLLECTION_ID,
        [Query.equal("userId", currentUser.$id)]
      );

      if (hospitalData.documents.length > 0) {
        const data = hospitalData.documents[0];

        setHospital({
  hospitalName: data.hospitalName,
  email: data.email,
  hfrId: data.hfrId,
});

console.log("HFR ID FROM APPWRITE:", data.hfrId);

        hospitalProfile.name = data.hospitalName;
        hospitalProfile.email = data.email;
        hospitalProfile.hfrId = data.hfrId;
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await account.deleteSession("current");
    } catch (e) {}

    navigation.reset({
      index: 0,
      routes: [{ name: "Landing" }],
    });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View
        style={{
          backgroundColor: colors.primary,
          paddingTop: 60,
          paddingBottom: 30,
          alignItems: "center",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <Image
          source={
            hospitalLogos[hospital.hfrId?.trim()] ||
            require("../../assets/images/hospital.jpg")
          }
          resizeMode="contain"
          style={{
            width: 130,
            height: 130,
            borderRadius: 65,
            borderWidth: 4,
            borderColor: "#fff",
            backgroundColor: "#fff",
          }}
        />

        <Text
          style={{
            color: "#fff",
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 15,
          }}
        >
          {hospital.hospitalName}
        </Text>

        <Text style={{ color: "#fff", marginTop: 5, fontSize: 16 }}>
          Hospital Account
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          margin: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 4,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: colors.primary,
            marginBottom: 20,
          }}
        >
          Hospital Details
        </Text>

        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>Hospital Name</Text>
          <Text style={{ fontSize: 18, fontWeight: "600", marginTop: 5 }}>
            {hospital.hospitalName}
          </Text>
        </View>

        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>Email</Text>
          <Text style={{ fontSize: 16, marginTop: 5 }}>
            {hospital.email || "Not available"}
          </Text>
        </View>

        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>HFR Registration ID</Text>
          <Text style={{ fontSize: 18, fontWeight: "600", marginTop: 5 }}>
            {hospital.hfrId || "Not available"}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          marginHorizontal: 20,
          marginBottom: 40,
          backgroundColor: "#D32F2F",
          padding: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
          Logout
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}