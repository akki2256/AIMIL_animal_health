"use client";

import { CheckCircle2, Smartphone } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  DUMMY_OTP,
  OTP_LENGTH,
  OTP_RESEND_SECONDS,
  isValidIndianMobile,
  maskPhone,
  normalizePhone,
} from "@/lib/auth-otp";

type Step = "phone" | "otp" | "success";

export function OtpLoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const otpRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step !== "otp" || resendIn <= 0) return;
    const id = window.setInterval(() => {
      setResendIn((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step, resendIn]);

  useEffect(() => {
    if (step === "otp") {
      const t = window.setTimeout(() => otpRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [step]);

  async function sendOtp(e?: FormEvent) {
    e?.preventDefault();
    setError("");
    const normalized = normalizePhone(phone);
    if (!isValidIndianMobile(normalized)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 600));
    setSending(false);
    setPhone(normalized);
    setOtp("");
    setStep("otp");
    setResendIn(OTP_RESEND_SECONDS);
  }

  async function verifyOtp(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (otp.length !== OTP_LENGTH) {
      setError(`Enter the ${OTP_LENGTH}-digit OTP.`);
      return;
    }
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 700));
    setVerifying(false);
    if (otp !== DUMMY_OTP) {
      setError("Invalid OTP. Use the demo code shown below.");
      return;
    }
    setStep("success");
    window.setTimeout(() => router.push("/"), 1400);
  }

  if (step === "success") {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <CheckCircle2 className="mb-4 text-brand" size={64} />
        <h2 className="text-2xl font-extrabold text-brand-deep sm:text-3xl">
          You’re logged in
        </h2>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Welcome back · redirecting to home…
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {step === "phone" ? (
        <form onSubmit={sendOtp} className="space-y-7 sm:space-y-8">
          <div>
            <label
              htmlFor="phone"
              className="mb-2.5 block text-base font-semibold text-foreground sm:text-lg"
            >
              Mobile number
            </label>
            <div className="flex min-h-[3.5rem] overflow-hidden rounded-2xl border-2 border-line bg-white focus-within:border-brand sm:min-h-16">
              <span className="flex items-center border-r-2 border-line bg-surface-soft px-4 text-base font-bold text-muted sm:px-5 sm:text-lg">
                +91
              </span>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(normalizePhone(e.target.value));
                  setError("");
                }}
                className="min-w-0 flex-1 px-4 text-lg outline-none sm:px-5 sm:text-xl"
                aria-invalid={Boolean(error)}
              />
            </div>
          </div>

          {error ? (
            <p className="text-base font-medium text-red-600" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={sending}
            className="ym-btn flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-brand text-base font-extrabold tracking-wide text-white uppercase disabled:opacity-60 sm:min-h-16 sm:text-lg"
          >
            <Smartphone size={20} />
            {sending ? "Sending OTP…" : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp} className="space-y-7 sm:space-y-8">
          <p className="text-base text-muted sm:text-lg">
            Enter the OTP sent to{" "}
            <strong className="text-foreground">{maskPhone(phone)}</strong>
          </p>

          <div className="rounded-2xl border-2 border-accent/60 bg-accent-soft px-4 py-4 text-center text-sm text-promo-text sm:text-base">
            Demo OTP:{" "}
            <strong className="tracking-[0.25em]">{DUMMY_OTP}</strong>
            <span className="mt-1 block text-xs text-muted sm:text-sm">
              (No real SMS in this sample)
            </span>
          </div>

          <div>
            <label
              htmlFor="otp"
              className="mb-2.5 block text-base font-semibold text-foreground sm:text-lg"
            >
              One-time password
            </label>
            <input
              ref={otpRef}
              id="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={OTP_LENGTH}
              placeholder="••••••"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH));
                setError("");
              }}
              className="min-h-16 w-full rounded-2xl border-2 border-line bg-white px-4 text-center text-2xl font-bold tracking-[0.4em] outline-none focus:border-brand sm:min-h-[4.5rem] sm:text-3xl"
              aria-invalid={Boolean(error)}
            />
          </div>

          {error ? (
            <p className="text-base font-medium text-red-600" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={verifying}
            className="ym-btn min-h-14 w-full rounded-full bg-brand text-base font-extrabold tracking-wide text-white uppercase disabled:opacity-60 sm:min-h-16 sm:text-lg"
          >
            {verifying ? "Verifying…" : "Verify & Login"}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3 text-base">
            <button
              type="button"
              className="font-semibold text-brand underline-offset-2 hover:underline"
              onClick={() => {
                setStep("phone");
                setOtp("");
                setError("");
              }}
            >
              Change number
            </button>
            <button
              type="button"
              disabled={resendIn > 0 || sending}
              className="font-semibold text-muted disabled:opacity-50"
              onClick={() => sendOtp()}
            >
              {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend OTP"}
            </button>
          </div>
        </form>
      )}

      <p className="mt-10 text-center text-sm text-muted sm:mt-12 sm:text-base">
        By continuing, you agree to our{" "}
        <Link href="/#terms" className="text-brand underline-offset-2 hover:underline">
          Terms
        </Link>{" "}
        &{" "}
        <Link href="/#privacy" className="text-brand underline-offset-2 hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
