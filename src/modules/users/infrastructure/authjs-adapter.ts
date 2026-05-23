import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/shared/prisma/client";

// Basic config for Auth.js using Prisma Adapter
export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    // Providers will be configured in the use-case layer or server actions
    // For now, we set up the foundation.
  ],
});
