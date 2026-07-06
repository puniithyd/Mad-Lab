import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  TextInput,
  Image,
} from "react-native";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../theme/color";
import { getRequests } from "../api/requests";
import { donorProfile } from "../data/donor";
import { hospitalLogos } from "../data/hospitalLogos";

export default function DonorHome({ navigation, route }) {
  const donor = donorProfile;
  const donorBlood = donor.blood || "O+";
  const donorId = donor.userId || "";

  const [search, setSearch] = useState("");
  const [onlyCompatible, setOnlyCompatible] = useState(false);
  const [requests, setRequests] = useState([]);
  const [acceptedRequestIds, setAcceptedRequestIds] = useState([]);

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

  useEffect(() => {
    loadRequests();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRequests();

      if (route?.params?.acceptedRequestId) {
        setAcceptedRequestIds((prev) => [
          ...new Set([...prev, route.params.acceptedRequestId]),
        ]);

        navigation.setParams({ acceptedRequestId: undefined });
      }
    }, [route?.params?.acceptedRequestId])
  );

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
    if (!location) return alert("No location available");
    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${location}`
    );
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
    const acceptedByMe =
      item.acceptedByDonorId &&
      donorId &&
      item.acceptedByDonorId === donorId;

    const locallyAccepted = acceptedRequestIds.includes(item.$id);

    if (item.status !== "pending") return false;
    if (acceptedByMe || locallyAccepted) return false;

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

    return (
      <View style={card}>
       <Image
  source={
    hospitalLogos[item.hfrId?.trim()] ||
    require("../assets/images/hospital.jpg")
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

        <Text style={hospitalName}>{item.hospital}</Text>

        <Text style={detailText}>
          Patient: <Text style={bold}>{item.patientName}</Text>
        </Text>

        <Text style={detailText}>
          Blood Needed: <Text style={bold}>{item.bloodGroup}</Text>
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

        <Text style={detailText}>Contact: {item.contact}</Text>

        <View style={buttonRow}>
          <TouchableOpacity
            disabled={!compatible}
            style={[
              actionBtn,
              {
                backgroundColor: compatible ? colors.primary : "#ccc",
                marginRight: 8,
              },
            ]}
            onPress={() => handleAccept(item)}
          >
            <Text style={actionText}>Accept</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[actionBtn, { backgroundColor: "#2e7d32", marginRight: 8 }]}
            onPress={() => callHospital(item.contact)}
          >
            <Text style={actionText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              actionBtn,
              {
                borderWidth: 1,
                borderColor: colors.primary,
                backgroundColor: "#fff",
              },
            ]}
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
    <SafeAreaView style={container}>
      <View style={content}>
        <Text style={title}>Welcome Donor ❤️ ({donorBlood})</Text>

        <TextInput
          placeholder="Search hospital or blood group..."
          value={search}
          onChangeText={setSearch}
          style={searchInput}
        />

        <View style={tabs}>
          <TouchableOpacity
            style={[
              tabBtn,
              !onlyCompatible && { backgroundColor: colors.primary },
            ]}
            onPress={() => setOnlyCompatible(false)}
          >
            <Text
              style={[
                tabText,
                { color: !onlyCompatible ? "#fff" : "#000" },
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              tabBtn,
              onlyCompatible && { backgroundColor: colors.primary },
            ]}
            onPress={() => setOnlyCompatible(true)}
          >
            <Text
              style={[
                tabText,
                { color: onlyCompatible ? "#fff" : "#000" },
              ]}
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
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}

const container = {
  flex: 1,
  backgroundColor: "#f5f5f5",
};

const content = {
  flex: 1,
  paddingHorizontal: 15,
  paddingTop: 10,
};

const title = {
  fontSize: 22,
  fontWeight: "bold",
  color: colors.primary,
};

const searchInput = {
  backgroundColor: "#fff",
  padding: 12,
  borderRadius: 10,
  marginTop: 15,
};

const tabs = {
  flexDirection: "row",
  marginTop: 15,
  backgroundColor: "#eee",
  borderRadius: 10,
};

const tabBtn = {
  flex: 1,
  padding: 12,
  borderRadius: 10,
  alignItems: "center",
};

const tabText = {
  fontWeight: "bold",
};

const card = {
  backgroundColor: "#fff",
  padding: 15,
  borderRadius: 15,
  marginBottom: 15,
  elevation: 3,
};

const hospitalImage = {
  width: "100%",
  height: 120,
  borderRadius: 10,
  marginBottom: 10,
  backgroundColor: "#fff",
};

const hospitalName = {
  fontSize: 18,
  fontWeight: "bold",
  color: colors.primary,
};

const detailText = {
  marginTop: 5,
};

const bold = {
  fontWeight: "bold",
};

const buttonRow = {
  flexDirection: "row",
  marginTop: 15,
};

const actionBtn = {
  flex: 1,
  padding: 12,
  borderRadius: 10,
  alignItems: "center",
};

const actionText = {
  color: "#fff",
  fontWeight: "bold",
};