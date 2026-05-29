import { View, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme/color";

export default function YesNoQuestion({ label, value, setValue }) {
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontSize: 16 }}>
        {label}
      </Text>

      <View style={{ flexDirection: "row", marginTop: 10 }}>
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: value === true ? colors.primary : "#eee",
            padding: 12,
            borderRadius: 10,
            marginRight: 10,
            alignItems: "center"
          }}
          onPress={() => setValue(true)}
        >
          <Text style={{ color: value === true ? "#fff" : "#000" }}>
            Yes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: value === false ? colors.primary : "#eee",
            padding: 12,
            borderRadius: 10,
            alignItems: "center"
          }}
          onPress={() => setValue(false)}
        >
          <Text style={{ color: value === false ? "#fff" : "#000" }}>
            No
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
