import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Query } from "appwrite";
import { colors } from "../theme/color";
import {
  account,
  databases,
  ID,
  DATABASE_ID,
  DONORS_COLLECTION_ID,
  HOSPITAL_COLLECTION_ID,
  VERIFIED_HOSPITALS_COLLECTION_ID,
} from "../config/appwrite";

const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

export default function SignupScreen({ navigation, route }) {
  const role = route.params?.role || "donor";
  const isDonor = role === "donor";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [kpmeId, setKpmeId] = useState("");
  const [bloodgroup, setBloodgroup] = useState("O+");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill all required fields");
      return;
    }

    if (isDonor && !phone.trim()) {
      alert("Please enter phone number");
      return;
    }

    if (!isDonor && !kpmeId.trim()) {
      alert("Please enter KPME ID");
      return;
    }

    try {
      try {
        await account.deleteSession("current");
      } catch (e) {}

      if (isDonor) {
        const user = await account.create(
          ID.unique(),
          email.trim().toLowerCase(),
          password,
          name.trim()
        );

        await databases.createDocument(
          DATABASE_ID,
          DONORS_COLLECTION_ID,
          ID.unique(),
          {
            userId: user.$id,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            bloodgroup: bloodgroup,
          }
        );

        alert("Donor account created successfully");
        navigation.navigate("Login", { role: "donor" });
        return;
      }

      const verified = await databases.listDocuments(
        DATABASE_ID,
        VERIFIED_HOSPITALS_COLLECTION_ID,
        [Query.equal("kpmeId", kpmeId.trim().toUpperCase())]
      );

      if (verified.documents.length === 0) {
        alert("Invalid KPME ID. Hospital is not verified.");
        return;
      }

      const verifiedHospital = verified.documents[0];

      const user = await account.create(
        ID.unique(),
        email.trim().toLowerCase(),
        password,
        verifiedHospital.hospitalName
      );

      await databases.createDocument(
        DATABASE_ID,
        HOSPITAL_COLLECTION_ID,
        ID.unique(),
        {
          userId: user.$id,
          hospitalName: verifiedHospital.hospitalName,
          email: email.trim().toLowerCase(),
          kpmeId: kpmeId.trim().toUpperCase(),
        }
      );

      alert("Hospital verified and account created successfully");
      navigation.navigate("Login", { role: "hospital" });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isDonor ? "Create Donor Account" : "Create Hospital Account"}
      </Text>

      <TextInput
        placeholder={isDonor ? "Full Name" : "Hospital Name"}
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {isDonor ? (
        <>
          <TextInput
            placeholder="Phone Number"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Blood Group</Text>

          <View style={styles.bloodContainer}>
            {bloodGroups.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setBloodgroup(item)}
                style={[
                  styles.bloodButton,
                  bloodgroup === item && styles.selectedBloodButton,
                ]}
              >
                <Text
                  style={[
                    styles.bloodText,
                    bloodgroup === item && styles.selectedBloodText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      ) : (
        <TextInput
          placeholder="KPME Certificate Number"
          style={styles.input}
          value={kpmeId}
          onChangeText={setKpmeId}
          autoCapitalize="characters"
        />
      )}

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          style={styles.passwordInput}
        />

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="gray"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          navigation.navigate("Login", { role: isDonor ? "donor" : "hospital" })
        }
      >
        <Text style={styles.loginText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  bloodContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 15,
  },
  bloodButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    marginRight: 8,
    marginBottom: 8,
  },
  selectedBloodButton: {
    backgroundColor: colors.primary,
  },
  bloodText: {
    color: colors.primary,
    fontWeight: "bold",
  },
  selectedBloodText: {
    color: "#fff",
  },
  passwordContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loginText: {
    textAlign: "center",
    marginTop: 15,
    color: colors.primary,
    fontWeight: "bold",
  },
});