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
        let isNewUser = false;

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
            isNewUser = true;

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

        return true;
      } catch (error) {
        console.error("SignIn error:", error);
        return false;
      }
    },
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
      }
      if (trigger === "update" && session) {
        token = { ...token, ...session };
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
