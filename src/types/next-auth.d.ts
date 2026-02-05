import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    id_token?: string;
    userId?: string;
    user?: {
      id?: string;
      name?: string;
      email?: string;
      image?: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
  }
  
  interface Profile {
    sub?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    id_token?: string;
    userId?: string;
    id?: string;
    email?: string;
    name?: string;
    picture?: string;
  }
}