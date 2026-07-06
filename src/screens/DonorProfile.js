import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { colors } from "../theme/color";

import {
  donorProfile,
  setDonorImage,
  loadDonorProfile
} from "../data/donor";

import { uploadImage } from "../api/storage";

export default function DonorProfile({ navigation }) {

  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    loadDonorProfile();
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

      const localUri = result.assets[0].uri;

      // ✅ CLOUD UPLOAD
      const uploadedUrl = await uploadImage(localUri);

      if (uploadedUrl) {

        await setDonorImage(uploadedUrl);

        // REFRESH UI
        setRefresh(!refresh);

      } else {
        alert("Upload failed");
      }
    }
  };

  // ✅ LOGOUT
  const handleLogout = () => {

    donorProfile.name = "";
    donorProfile.phone = "";
    donorProfile.blood = "";
    donorProfile.image = "";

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
              donorProfile.image
                ? { uri: donorProfile.image }
                : require("../assets/images/icon.jpg")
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
          {donorProfile.name || "Blood Donor"}
        </Text>

        <Text
          style={{
            color: "#fff",
            marginTop: 5,
            fontSize: 16
          }}
        >
          Donor Account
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
          Donor Details
        </Text>

        {/* NAME */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>
            Name
          </Text>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              marginTop: 5
            }}
          >
            {donorProfile.name || "Donor"}
          </Text>
        </View>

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
            {donorProfile.phone || "9876543210"}
          </Text>
        </View>

        {/* BLOOD GROUP */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ color: "gray" }}>
            Blood Group
          </Text>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              marginTop: 5,
              color: colors.primary
            }}
          >
            {donorProfile.blood || "O+"}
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
