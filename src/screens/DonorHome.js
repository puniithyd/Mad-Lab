import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  TextInput,
  Image,
} from "react-native";
import { useState, useEffect } from "react";
import { colors } from "../theme/color";
import { getRequests } from "../api/requests";
import { donorProfile } from "../data/donor";
import { hospitalLogos } from "../data/hospitalLogos";

export default function DonorHome({ navigation }) {
  const donor = donorProfile;
  const donorBlood = donor.blood || "O+";
  const donorId = donor.userId || "";

  const [search, setSearch] = useState("");
  const [onlyCompatible, setOnlyCompatible] = useState(false);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const data = await getRequests();
      setRequests(data);
    } catch (err) {
      console.log("Error loading requests:", err);
    }
  };

  const callHospital = (phone) => {
    if (!phone) return alert("No contact number");
    Linking.openURL(`tel:${phone}`);
  };

  const openMap = (location) => {
    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${location}`
    );
  };

  const compatibility = {
    "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
    "O+": ["O+", "A+", "B+", "AB+"],
    "A-": ["A-", "A+", "AB-", "AB+"],
    "A+": ["A+", "AB+"],
    "B-": ["B-", "B+", "AB-", "AB+"],
    "B+": ["B+", "AB+"],
    "AB-": ["AB-", "AB+"],
    "AB+": ["AB+"],
  };

  const isCompatible = (donorBloodGroup, requiredBloodGroup) => {
    return compatibility[donorBloodGroup]?.includes(requiredBloodGroup);
  };

  const handleAccept = (item) => {
    navigation.navigate("Step1", {
      requestId: item.$id,
      requestData: {
        id: item.$id,
        hospital: item.hospital || "",
        patientName: item.patientName || "",
        bloodGroup: item.bloodGroup || "",
        location: item.location || "",
        contact: item.contact || "",
        status: item.status || "",
      },
      user: {
        userId: donor.userId || "",
        name: donor.name || "",
        phone: donor.phone || "",
        blood: donor.blood || "",
      },
    });
  };

  const handleDecline = (id) => {
    setRequests((prev) => prev.filter((item) => item.$id !== id));
  };

const filteredData = requests.filter((item) => {
  if (item.status !== "pending") return false;

  const matchesSearch =
    item.hospital?.toLowerCase().includes(search.toLowerCase()) ||
    item.bloodGroup?.toLowerCase().includes(search.toLowerCase()) ||
    item.location?.toLowerCase().includes(search.toLowerCase());

  const compatible = isCompatible(donorBlood, item.bloodGroup);

  if (onlyCompatible) return matchesSearch && compatible;

  return matchesSearch;
});

  const renderItem = ({ item }) => {
    const compatible = isCompatible(donorBlood, item.bloodGroup);
    const acceptedByMe =
      item.acceptedByDonorId &&
      donorId &&
      item.acceptedByDonorId === donorId;

    return (
      <View
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 15,
          marginBottom: 15,
          elevation: 3,
        }}
      >
        <Image
          source={
            hospitalLogos[item.hospital] ||
            require("../assets/images/hospital.png")
          }
          resizeMode="contain"
          style={{
            width: "100%",
            height: 120,
            borderRadius: 10,
            marginBottom: 10,
            backgroundColor: "#fff",
          }}
        />

        <Text style={{ fontSize: 18, fontWeight: "bold", color: colors.primary }}>
          {item.hospital}
        </Text>

        <Text style={{ marginTop: 5 }}>
          Patient: <Text style={{ fontWeight: "bold" }}>{item.patientName}</Text>
        </Text>

        <Text style={{ marginTop: 5 }}>
          Blood Needed:{" "}
          <Text style={{ fontWeight: "bold" }}>{item.bloodGroup}</Text>
        </Text>

        <Text
          style={{
            marginTop: 5,
            color: compatible ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {compatible ? "Compatible" : "Not Compatible"}
        </Text>

        <TouchableOpacity onPress={() => openMap(item.location)}>
          <Text style={{ color: colors.primary, marginTop: 5 }}>
            📍 {item.location}
          </Text>
        </TouchableOpacity>

        <Text style={{ marginTop: 5 }}>Contact: {item.contact}</Text>

        <View style={{ flexDirection: "row", marginTop: 15 }}>
          <TouchableOpacity
            disabled={!compatible || acceptedByMe}
            style={{
              flex: 1,
              backgroundColor: acceptedByMe
                ? "green"
                : compatible
                ? colors.primary
                : "#ccc",
              padding: 12,
              borderRadius: 10,
              marginRight: 8,
              alignItems: "center",
            }}
            onPress={() => handleAccept(item)}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>
              {acceptedByMe ? "Accepted" : "Accept"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: "#2e7d32",
              padding: 12,
              borderRadius: 10,
              marginRight: 8,
              alignItems: "center",
            }}
            onPress={() => callHospital(item.contact)}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: colors.primary,
              padding: 12,
              borderRadius: 10,
              alignItems: "center",
            }}
            onPress={() => handleDecline(item.$id)}
          >
            <Text style={{ color: colors.primary, fontWeight: "bold" }}>
              Decline
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5", padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.primary }}>
        Welcome Donor ❤️ ({donorBlood})
      </Text>

      <TextInput
        placeholder="Search hospital or blood group..."
        value={search}
        onChangeText={setSearch}
        style={{
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 10,
          marginTop: 15,
        }}
      />

      <View
        style={{
          flexDirection: "row",
          marginTop: 15,
          backgroundColor: "#eee",
          borderRadius: 10,
        }}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            padding: 12,
            backgroundColor: !onlyCompatible ? colors.primary : "transparent",
            borderRadius: 10,
            alignItems: "center",
          }}
          onPress={() => setOnlyCompatible(false)}
        >
          <Text
            style={{
              color: !onlyCompatible ? "#fff" : "#000",
              fontWeight: "bold",
            }}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flex: 1,
            padding: 12,
            backgroundColor: onlyCompatible ? colors.primary : "transparent",
            borderRadius: 10,
            alignItems: "center",
          }}
          onPress={() => setOnlyCompatible(true)}
        >
          <Text
            style={{
              color: onlyCompatible ? "#fff" : "#000",
              fontWeight: "bold",
            }}
          >
            Compatible
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.$id}
        renderItem={renderItem}
        style={{ marginTop: 15 }}
      />
    </View>
  );
}