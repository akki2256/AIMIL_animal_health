import { OtpLoginForm } from "@/components/OtpLoginForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Login",
  description: "Sign in to AIMILVETS with your mobile number and OTP.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-xl flex-col justify-center px-5 py-10 sm:max-w-2xl sm:px-8 sm:py-14 lg:max-w-3xl lg:px-10">
      <div className="mb-8 text-left sm:mb-10 sm:text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl lg:text-5xl">
          Login / Sign up
        </h1>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Use your phone number — we’ll send a one-time password.
        </p>
      </div>
      <OtpLoginForm />
    </div>
  );
}
