import { Client, Databases } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://cloud.appwrite.io/v1") // or your local
  .setProject("");

export const databases = new Databases(client);

export const DATABASE_ID = "blood-connect";
export const COLLECTION_ID = "requests";