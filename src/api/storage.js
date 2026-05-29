import { storage } from "./appwrite";
import { ID } from "appwrite";

const BUCKET_ID = "hospital-images"; // ✅ YOUR BUCKET ID

export const uploadImage = async (uri) => {
  try {
    const fileName = uri.split("/").pop();

    const file = {
      uri,
      name: fileName,
      type: "image/jpeg"
    };

    const res = await storage.createFile(
      BUCKET_ID,
      ID.unique(),
      file
    );

    // ✅ RETURN IMAGE URL
    return storage.getFilePreview(BUCKET_ID, res.$id);

  } catch (err) {
    console.log("Upload error:", err);
    return null;
  }
};