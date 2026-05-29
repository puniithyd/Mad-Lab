import { databases } from "./appwrite";
import { ID } from "appwrite";

const DB_ID = "69f3b875003d933faf99";
const COLLECTION_ID = "requests";

export const createRequest = async (data) => {
  return await databases.createDocument(
    DB_ID,
    COLLECTION_ID,
    ID.unique(),
    data
  );
};

export const getRequests = async () => {
  const res = await databases.listDocuments(
    DB_ID,
    COLLECTION_ID
  );

  return res.documents;
};

export const acceptRequest = async (id, donor) => {
  try {
    await databases.updateDocument(
      DB_ID,
      COLLECTION_ID,
      id,
      {
        status: "accepted",

        // ✅ STORE EVERYTHING
        donorName: donor.donorName,
        donorBlood: donor.donorBlood,
        donorPhone: donor.donorPhone,
        donorImage: donor.donorImage // 🔥 THIS IS THE KEY FIX
      }
    );
    return true;
  } catch (err) {
    console.log("Accept error:", err);
    return false;
  }
};
