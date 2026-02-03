// frontend/app/api/auth/[...auth].ts
import { auth } from "../../../lib/auth";

// Better Auth creates a unified handler for Next.js App Router
export const GET = auth.handler;
export const POST = auth.handler;