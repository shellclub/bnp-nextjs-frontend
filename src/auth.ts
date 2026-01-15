import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        username: {},
        password: {},
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const user = await prisma.user_data.findFirst({
          where: {
            username: credentials.username as string
          }
        })

        if (!user || !user.password) return null;

        // MD5 substring hashing to match legacy PHP system
        const inputHash = crypto.createHash('md5').update(credentials.password as string).digest('hex').substring(0, 15);

        if (inputHash === user.password) {
          return {
            id: String(user.user_id),
            name: user.fname + " " + (user.lname || ""),
            email: user.email,
            image: user.file
          }
        }
        return null;
      },
    }),
  ],
});
