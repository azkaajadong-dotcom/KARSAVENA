import { createSupabaseServerClient } from "@/lib/supabase/server";
import { jsonOk, withErrorHandling } from "@/lib/api/handler";
import { parseJsonBody } from "@/lib/validation/parse";
import { loginSchema } from "@/schemas/auth.schema";
import { loginUser } from "@/services/auth.service";

/**
 * POST /api/auth/login
 *
 * Body: { email, password }
 * 200: { data: { user } }   (session cookies are set on the response)
 * 401: invalid credentials
 * 403: email not confirmed
 */
export const POST = withErrorHandling(async (request: Request) => {
  const input = await parseJsonBody(request, loginSchema);
  const supabase = await createSupabaseServerClient();
  const user = await loginUser(supabase, input);
  return jsonOk({ user });
});
