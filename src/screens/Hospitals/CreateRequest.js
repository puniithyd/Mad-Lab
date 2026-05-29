import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/color";
import { createRequest } from "../../api/requests";
import { hospitalProfile } from "../../data/hospital";

export default function CreateRequest({ navigation }) {

  const [patientName, setPatientName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");

  const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

  const handleCreate = async () => {

    // ✅ VALIDATION
    if (!patientName || !bloodGroup || !location || !contact) {
      alert("Please fill all fields");
      return;
    }

    try {

      const requestData = {
        hospital: hospitalProfile.name,
        hospitalImage: hospitalProfile.image || "",
        patientName,
        bloodGroup,
        location,
        contact,
        status: "pending"
      };

      console.log("SENDING DATA:", requestData);

      await createRequest(requestData);

      alert("Request Created");

      navigation.goBack();

    } catch (err) {

      console.log("CREATE REQUEST ERROR:", err);

      alert("Error creating request");
    }
  };

  return (
    <View style={{
      flex: 1,
      padding: 20,
      backgroundColor: "#f5f5f5"
    }}>

      {/* HEADER */}
      <Text style={{
        fontSize: 22,
        fontWeight: "bold",
        color: colors.primary
      }}>
        Create Request
      </Text>

      {/* PATIENT NAME */}
      <TextInput
        placeholder="Patient Name"
        value={patientName}
        onChangeText={setPatientName}
        style={{
          marginTop: 15,
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 10
        }}
      />

      {/* BLOOD GROUP BUTTONS */}
      <Text style={{ marginTop: 20, fontWeight: "bold" }}>
        Select Blood Group
      </Text>

      <View style={{
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 10
      }}>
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
              backgroundColor: bloodGroup === bg ? colors.primary : "#fff"
            }}
          >
            <Text style={{
              color: bloodGroup === bg ? "#fff" : colors.primary,
              fontWeight: "bold"
            }}>
              {bg}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LOCATION */}
      <TextInput
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        style={{
          marginTop: 15,
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 10
        }}
      />

      {/* CONTACT */}
      <TextInput
        placeholder="Contact Number"
        value={contact}
        onChangeText={setContact}
        keyboardType="phone-pad"
        style={{
          marginTop: 15,
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 10
        }}
      />

      {/* SUBMIT */}
      <TouchableOpacity
        onPress={handleCreate}
        style={{
          marginTop: 30,
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 10,
          alignItems: "center"
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Submit Request
        </Text>
      </TouchableOpacity>

    </View>
  );
}