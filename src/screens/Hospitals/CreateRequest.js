import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Query } from "appwrite";
import { colors } from "../../theme/color";
import { createRequest } from "../../api/requests";

import {
  account,
  databases,
  DATABASE_ID,
  HOSPITAL_COLLECTION_ID,
} from "../../config/appwrite";

export default function CreateRequest({ navigation }) {
  const [patientName, setPatientName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");

  const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

  const handleCreate = async () => {
    if (!patientName.trim() || !bloodGroup || !location.trim() || !contact.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      const currentUser = await account.get();

      console.log("CURRENT USER ID:", currentUser.$id);
      console.log("CURRENT USER EMAIL:", currentUser.email);

      const hospitalData = await databases.listDocuments(
        DATABASE_ID,
        HOSPITAL_COLLECTION_ID,
        [Query.equal("userId", currentUser.$id)]
      );

      console.log("FOUND HOSPITAL DATA:", hospitalData.documents);

      if (hospitalData.documents.length === 0) {
        alert("Hospital profile not found");
        return;
      }

      const hospital = hospitalData.documents[0];

      alert("Creating request for: " + hospital.hospitalName);

      const requestData = {
        hospital: hospital.hospitalName,
        hospitalImage: "",
        hospitalUserId: currentUser.$id,
        patientName: patientName.trim(),
        bloodGroup: bloodGroup,
        location: location.trim(),
        contact: contact.trim(),
        status: "pending",
      };

      console.log("SENDING DATA:", requestData);

      await createRequest(requestData);

      alert("Request Created");
      navigation.goBack();
    } catch (err) {
      console.log("CREATE REQUEST ERROR:", err);
      alert(err.message || "Error creating request");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5",
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          color: colors.primary,
        }}
      >
        Create Request
      </Text>

      <TextInput
        placeholder="Patient Name"
        value={patientName}
        onChangeText={setPatientName}
        style={input}
      />

      <Text style={{ marginTop: 20, fontWeight: "bold" }}>
        Select Blood Group
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          marginTop: 10,
        }}
      >
        {bloodGroups.map((bg) => (
          <TouchableOpacity
            key={bg}
            onPress={() => setBloodGroup(bg)}
            style={{
              padding: 10,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.primary,
              margin: 5,
              backgroundColor: bloodGroup === bg ? colors.primary : "#fff",
            }}
          >
            <Text
              style={{
                color: bloodGroup === bg ? "#fff" : colors.primary,
                fontWeight: "bold",
              }}
            >
              {bg}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        style={input}
      />

      <TextInput
        placeholder="Contact Number"
        value={contact}
        onChangeText={setContact}
        keyboardType="phone-pad"
        style={input}
      />

      <TouchableOpacity
        onPress={handleCreate}
        style={{
          marginTop: 30,
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Submit Request
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const input = {
  marginTop: 15,
  backgroundColor: "#fff",
  padding: 12,
  borderRadius: 10,
};