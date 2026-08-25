import { GalleryVerticalEnd } from "lucide-react";
import { LoginForm } from "./components/login-form";
import { useAuth } from "@/app/utils/hooks/useAuth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Login",
  description:
    "Secure login page for IEEE Damietta members. Access your account, event registrations, and track resources.",
  keywords: ["IEEE Damietta login", "IEEE Damietta member access", "IEEE DSB login"],
  alternates: {
    canonical: "https://ieeedamietta.org/login",
  },
  openGraph: {
    title: "IEEE Damietta | Member Login",
    description: "Access your IEEE Damietta account and member features.",
    url: "https://ieeedamietta.org/login",
    images: ["/images/logo.jpg"],
  },
};

export default async function LoginPage() {
  const { getUserData } = useAuth();

  const user = await getUserData();

  if (user) redirect("/");

  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-gray-900/95">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md">
              <img src="/images/logo.jpg" alt="ieee" />
            </div>
            IEEE Damietta
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="/images/join-team.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}
