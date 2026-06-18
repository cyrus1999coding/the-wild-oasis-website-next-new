import { auth } from "@/app/_lib/auth";

const handler = auth.handler;

export { handler as GET, handler as POST };
