import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Query } from "appwrite";
import { colors } from "../theme/color";
import { donorProfile } from "../data/donor";
import {
  account,
  databases,
  DATABASE_ID,
  DONORS_COLLECTION_ID,
  HOSPITAL_COLLECTION_ID,
} from "../config/appwrite";

export default function LoginScreen({ navigation, route }) {
  const role = route.params?.role || "donor";
  const isDonor = role === "donor";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    try {
      try {
        await account.deleteSession("current");
      } catch (e) {}

      await account.createEmailPasswordSession(
        email.trim().toLowerCase(),
        password
      );

      const currentUser = await account.get();

      if (isDonor) {
        const donorData = await databases.listDocuments(
          DATABASE_ID,
          DONORS_COLLECTION_ID,
          [Query.equal("userId", currentUser.$id)]
        );

        if (donorData.documents.length === 0) {
          alert("Donor profile not found");
          return;
        }

        const donor = donorData.documents[0];

        donorProfile.name = donor.name;
donorProfile.email = donor.email;
donorProfile.phone = donor.phone;
donorProfile.blood = donor.bloodgroup;
donorProfile.userId = currentUser.$id;
        navigation.replace("DonorTabs", {
          user: {
            name: donor.name,
            email: donor.email,
            phone: donor.phone,
            blood: donor.bloodgroup,
          },
        });
      } else {
        navigation.replace("HospitalTabs");
      }
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      alert(error.message);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        backgroundColor: colors.white,
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", color: colors.primary }}>
        {isDonor ? "Donor Login" : "Hospital Login"}
      </Text>

      <Text style={{ color: "gray", marginTop: 8, marginBottom: 20 }}>
        Enter your details to continue
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={input}
      />

      <View style={passwordContainer}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          style={passwordInput}
        />

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="gray"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          marginTop: 25,
          backgroundColor: colors.primary,
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup", { role: isDonor ? "donor" : "hospital" })}>
        <Text
          style={{
            textAlign: "center",
            marginTop: 15,
            color: colors.primary,
            fontWeight: "bold",
          }}
        >
          Don't have an account? Sign Up
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const input = {
  marginTop: 15,
  backgroundColor: "#fff",
  borderWidth: 1,
  borderColor: "#ddd",
  padding: 12,
  borderRadius: 10,
};

const passwordContainer = {
  marginTop: 15,
  borderWidth: 1,
  borderColor: "#ddd",
  borderRadius: 10,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 12,
};

const passwordInput = {
  flex: 1,
  paddingVertical: 12,
};