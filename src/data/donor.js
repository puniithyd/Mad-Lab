import AsyncStorage from "@react-native-async-storage/async-storage";

export let donorProfile = {
  name: "Donor",
  blood: "O+",
  phone: "0000000000",
  image: null
};

export const loadDonorProfile = async () => {
  const img = await AsyncStorage.getItem("donorImage");
  if (img) donorProfile.image = img;
};

export const setDonorImage = async (uri) => {
  donorProfile.image = uri;
  await AsyncStorage.setItem("donorImage", uri);
};