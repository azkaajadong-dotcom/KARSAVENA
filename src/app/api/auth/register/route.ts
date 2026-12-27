import { createSupabaseServerClient } from "@/lib/supabase/server";
import { jsonOk, withErrorHandling } from "@/lib/api/handler";
import { parseJsonBody } from "@/lib/validation/parse";
import { registerSchema } from "@/schemas/auth.schema";
import { registerUser } from "@/services/auth.service";

/**
 * POST /api/auth/register
 *
 * Body: { email, password, displayName? }
 * 201: { data: { user, requiresEmailConfirmation, sessionEstablished } }
 *
 * When email confirmation is disabled in Supabase Auth a session is created
 * immediately (cookies set, sessionEstablished = true). When it is enabled no
 * session is created and the client must wait for the confirmation link.
 */
export const POST = withErrorHandling(async (request: Request) => {
  const input = await parseJsonBody(request, registerSchema);
  const supabase = await createSupabaseServerClient();
  const result = await registerUser(supabase, input);
  return jsonOk(result, 201);
});
