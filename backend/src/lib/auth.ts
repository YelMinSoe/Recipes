import { APIError, betterAuth, boolean, email } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma"; // your prisma client instance
import { sendEmail } from "../utils/sendEmail";
import { emailOTP } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { resetPassword } from "better-auth/api";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),

  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: process.env.CLIENT_URL ? [process.env.CLIENT_URL] : [],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  emailVerification: {
    autoSignInAfterVerification: true,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "USER",
        input: false,
      },
      userStatus: {
        type: "string",
        required: false,
        defaultValue: "ACTIVE",
        input: false,
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
    },
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await prisma.user.findUnique({
            where: { id: session.userId },
            select: {
              userStatus: true,
            },
          });
          if (user?.userStatus === "BANNED") {
            throw new APIError("FORBIDDEN", {
              message: "Your account is banned",
            });
          }
        },
      },
    },
  },
  plugins: [
    emailOTP({
      overrideDefaultEmailVerification: true,
      sendVerificationOnSignUp: true,
      allowedAttempts: 3,
      expiresIn: 5 * 60,
      storeOTP: "hashed",
      sendVerificationOTP: async ({ email, otp, type }) => {
        if (type === "email-verification") {
          await sendEmail({
            to: email,
            subject: "Verify your email",
            viewFileName: "email",
            otp,
          });
        } else if (type === "forget-password") {
          await sendEmail({
            to: email,
            subject: "Reset your password",
            viewFileName: "email",
            otp,
          });
        }
      },
    }),
    nextCookies(),
  ],
});
