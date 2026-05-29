import React, { useEffect, useState } from "react";
import {
  View,
  Text,
 TouchableOpacity,
  Image,
  ScrollView
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { colors } from "../../theme/color";

import {
  hospitalProfile,
  setHospitalImage,
  loadHospitalProfile
} from "../../data/hospital";
import { uploadImage } from "../../api/storage";

export default function HospitalProfile({ navigation }) {

  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    loadHospitalProfile();
  }, []);

  // ✅ PICK IMAGE
  const pickImage = async () => {

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7
    });

    if (!result.canceled) {

      const uploadedUrl = await uploadImage(result.assets[0].uri);

      if (!uploadedUrl) {
        alert("Upload failed");
        return;
      }

      await setHospitalImage(uploadedUrl);

      // REFRESH UI
      setRefresh(!refresh);
    }
  };

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {

    // CLEAR PROFILE DATA
    hospitalProfile.name = "";
    hospitalProfile.phone = "";
    hospitalProfile.image = "";
    hospitalProfile.regId = "";
    hospitalProfile.address = "";

    // GO TO LOGIN SCREEN
    navigation.reset({
      index: 0,
      routes: [{ name: "Landing" }]
    });
  };

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5"
      }}
    >

      {/* HEADER */}
      <View
        style={{
          backgroundColor: colors.primary,
          paddingTop: 60,
          paddingBottom: 30,
          alignItems: "center",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30
        }}
      >

        {/* PROFILE IMAGE */}
        <TouchableOpacity onPress={pickImage}>

          <Image
            source={
              hospitalProfile.image
                ? { uri: hospitalProfile.image }
                : require("../../assets/images/hospital.png")
            }
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              borderWidth: 4,
              borderColor: "#fff"
            }}
          />

        </TouchableOpacity>

        <Text
          style={{
            color: "#fff",
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 15
          }}
        >
          {hospitalProfile.name || "City Hospital"}
        </Text>

        <Text
          style={{
            color: "#fff",
            marginTop: 5,
            fontSize: 16
          }}
        >
          Hospital Account
        </Text>

      </View>

      {/* DETAILS CARD */}
      <View
        style={{
          backgroundColor: "#fff",
          margin: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 4
        }}
      >

        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: colors.primary,
            marginBottom: 20
          }}
        >
          Hospital Details
        </Text>

        {/* PHONE */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>
            Phone Number
          </Text>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              marginTop: 5
            }}
          >
            {hospitalProfile.phone || "9876543210"}
          </Text>
        </View>

        {/* REG ID */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>
            Registration ID
          </Text>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              marginTop: 5
            }}
          >
            {hospitalProfile.regId || "HOSP-2026"}
          </Text>
        </View>

        {/* ADDRESS */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>
            Address
          </Text>

          <Text
            style={{
              fontSize: 16,
              marginTop: 5
            }}
          >
            {hospitalProfile.address || "Mysuru, Karnataka"}
          </Text>
        </View>

      </View>

      {/* LOGOUT BUTTON */}
      <TouchableOpacity
        onPress={handleLogout}
        style={{
          marginHorizontal: 20,
          marginBottom: 40,
          backgroundColor: "#D32F2F",
          padding: 16,
          borderRadius: 14,
          alignItems: "center"
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontWeight: "bold",
            fontSize: 16
          }}
        >
          Logout
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
