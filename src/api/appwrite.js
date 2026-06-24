import { Client, Databases, Storage } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://sgp.cloud.appwrite.io/v1") // ✅ Singapore
  .setProject("69f3b779003a6978b30c");

export const databases = new Databases(client);
export const storage = new Storage(client); // ✅ REQUIRED
export const HOSPITAL_COLLECTION_ID = "hospital";