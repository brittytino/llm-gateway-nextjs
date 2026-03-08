import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { db } from "@/lib/db";
import { createApiKey } from "@/lib/apiKey";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ profile, user }) {
      const githubId = profile?.id?.toString();
      if (!githubId) return false;

      try {
        const existingUser = await db.user.findUnique({ where: { githubId } });
        let currentUserId = existingUser?.id;

        if (!existingUser) {
          try {
            const createdUser = await db.user.create({
              data: {
                githubId,
                name: user.name,
                email: user.email,
                image: user.image,
              },
            });

            currentUserId = createdUser.id;

            const { keyHash } = createApiKey();
            await db.apiKey.create({
              data: {
                userId: createdUser.id,
                keyHash,
              },
            });
          } catch (error) {
            // If two callbacks race, recover gracefully by loading the winner row.
            const isUniqueConstraintError =
              typeof error === "object" &&
              error !== null &&
              "code" in error &&
              (error as { code?: string }).code === "P2002";

            if (isUniqueConstraintError) {
              const concurrentUser = await db.user.findUnique({ where: { githubId } });
              currentUserId = concurrentUser?.id;
            } else {
              throw error;
            }
          }
        }

        if (currentUserId) {
          // Ensure API key exists for returning users
          const existingApiKey = await db.apiKey.findUnique({
            where: { userId: currentUserId },
            select: { id: true },
          });

          if (!existingApiKey) {
            const { keyHash } = createApiKey();
            await db.apiKey.create({
              data: {
                userId: currentUserId,
                keyHash,
              },
            });
          }
        }

        if (currentUserId) {
          // Persist DB identity into the NextAuth user object so jwt callback can store it.
          user.id = currentUserId;
        }

        return true;
      } catch (error) {
        console.error("SignIn error:", error);
        return false;
      }
    },
    async jwt({ token, user, profile, trigger, session }) {
      if (trigger === "update" && session) {
        token = { ...token, ...session };
      }

      if (profile?.id) {
        token.githubId = profile.id.toString();
      }

      if (user?.id) {
        token.id = user.id;
      }

      // Normalize token.id to Prisma User.id. Provider identifiers can differ.
      if (!token.id) {
        const githubIdFromToken =
          typeof token.githubId === "string" ? token.githubId : undefined;
        const githubIdFromSub = typeof token.sub === "string" ? token.sub : undefined;
        const githubId = githubIdFromToken ?? githubIdFromSub;

        if (githubId) {
          const dbUser = await db.user.findUnique({
            where: { githubId },
            select: { id: true },
          });

          if (dbUser?.id) {
            token.id = dbUser.id;
            token.githubId = githubId;
            return token;
          }
        }

        if (token.email) {
          const dbUser = await db.user.findFirst({
            where: { email: token.email },
            select: { id: true, githubId: true },
          });

          if (dbUser?.id) {
            token.id = dbUser.id;
            token.githubId = dbUser.githubId;
          }
        }
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});
