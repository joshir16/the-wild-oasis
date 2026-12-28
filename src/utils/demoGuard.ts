import supabase from "../services/supabase";

export const DEMO_EMAIL = "demo@example.com";
export const DEMO_ERROR_MESSAGE =
  "Data mutations (create, update, delete) are deactivated in this demo app.";

export async function assertNotDemoUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session?.user?.email?.toLowerCase() === DEMO_EMAIL) {
    throw new Error(DEMO_ERROR_MESSAGE);
  }
}
