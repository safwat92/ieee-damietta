import { createServer } from "@/app/utils/supabase/server";
import { redirect } from "next/navigation";

export function useAuth() {
  const getUserData = async () => {
    const supabase = await createServer();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    return user;
  };

  const getProfileData = async (id) => {
    const supabase = await createServer();
    const {data} = await supabase.from("profiles").select("*").eq("id", id).single();

    return data;
  };

  const checkAuth = async () => {
    const user = await getUserData();

    if (!user) redirect("/");

    return user;
  };

  const checkAdmin = async () => {
    const user = await getUserData();
    const profile = await getProfileData(user.id);
    if (profile.role !== "admin") redirect("/");
    return profile;
  }

  return { getUserData, checkAuth, getProfileData, checkAdmin };
}
