import "server-only";

import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function verifyAdmin(
  accessToken: string
): Promise<boolean> {
  if (!accessToken) {
    return false;
  }

  const adminUserId = process.env.ADMIN_USER_ID;

  if (!adminUserId) {
    return false;
  }

  const {
    data: { user },
    error,
  } = await supabaseAdmin.auth.getUser(accessToken);

  if (error || !user) {
    return false;
  }

  return user.id === adminUserId;
}