import { databases } from "../config/appwrite";
import { ID, Query } from "appwrite";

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

export const getAcceptedRequestsForHospital = async (hospitalUserId) => {
  const res = await databases.listDocuments(
    DB_ID,
    COLLECTION_ID,
    [
      Query.equal("status", "accepted"),
      Query.equal("hospitalUserId", hospitalUserId),
    ]
  );

  return res.documents;
};

export const acceptRequest = async (id, donor) => {
  return await databases.updateDocument(
    DB_ID,
    COLLECTION_ID,
    id,
    {
      status: "accepted",
      donorName: donor.donorName || "Donor",
      donorBlood: donor.donorBlood || "N/A",
      donorPhone: donor.donorPhone || "N/A",
      acceptedByDonorId: donor.acceptedByDonorId || "",
    }
  );
};