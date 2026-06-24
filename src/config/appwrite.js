import { Client, Account, Databases, ID } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://sgp.cloud.appwrite.io/v1")
  .setProject("69f3b779003a6978b30c");

export const account = new Account(client);
export const databases = new Databases(client);
export { ID };

export const DATABASE_ID = "69f3b875003d933faf99";
export const REQUESTS_COLLECTION_ID = "requests";
export const DONORS_COLLECTION_ID = "donors";
export const HOSPITAL_COLLECTION_ID = "hospital";
export const VERIFIED_HOSPITALS_COLLECTION_ID = "verifiedHospitals";

