import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { betterAuth } from "better-auth";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("wanderlust");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    // Optional: if you don't provide a client, database transactions won't be enabled.
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,

      allowDangerousEmailAccountLinking: true,
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      //max age : 7 days
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  plugins: [jwt()],
});
