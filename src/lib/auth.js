import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

let client;

function getClient() {
  if (!client) {
    // console.log("MONGODB_URI:", process.env.MONGODB_URI);
    client = new MongoClient(process.env.MONGODB_URI);
  }
  return client;
}

const mongoClient = getClient();
const db = mongoClient.db("test");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: mongoClient,
  }),
  emailAndPassword: {
    enabled: true,
  },
});
