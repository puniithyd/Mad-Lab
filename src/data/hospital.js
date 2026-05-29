import AsyncStorage from "@react-native-async-storage/async-storage";

export let hospitalProfile = {
  name: "City Hospital",
  regId: "HOSP123",
  phone: "9876543210",
  address: "Bangalore",
  image: null
};

// LOAD
export const loadHospitalProfile = async () => {
  const img = await AsyncStorage.getItem("hospitalImage");
  if (img) hospitalProfile.image = img;
};

// SAVE
export const setHospitalImage = async (uri) => {
  hospitalProfile.image = uri;
  await AsyncStorage.setItem("hospitalImage", uri);
};