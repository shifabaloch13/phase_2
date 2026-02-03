import { betterAuth } from "better-auth";

// Initialize Better Auth with JWT configuration
const authInstance = betterAuth({
  secret: process.env.AUTH_SECRET || process.env.BETTER_AUTH_SECRET || "fallback-secret-change-in-production",
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 6,
  },
  socialProviders: {
    // Add social providers if needed
  },
  session: {
    expiresIn: 15 * 60, // 15 minutes for access token
  },
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  jwt: {
    expiresIn: 15 * 60, // 15 minutes for access token
    refreshExpiresIn: 7 * 24 * 60 * 60, // 7 days for refresh token
  },
  // API rate limiting configuration
  rateLimiter: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
  },
});

export const auth = authInstance;