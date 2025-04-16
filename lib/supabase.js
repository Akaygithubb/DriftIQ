
import { createServerClient } from "@supabase/ssr";

export const createClient = (cookieStore) => {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    },
  );
};



//todo-->

// createServerClient: This is the function that establishes a connection to Supabase, using the provided SUPABASE_URL and SUPABASE_ANON_KEY. The third argument is an options object, where we specify how to handle cookies (getAll and setAll).
// cookies.getAll(): It pulls all cookies from the cookieStore to include in the request headers.
// cookies.setAll(cookiesToSet): This method ensures that cookies are set correctly in the cookieStore when needed.
