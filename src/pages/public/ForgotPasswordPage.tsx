import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2, Lock, KeyRound, Eye, EyeOff, AlertCircle } from "lucide-react";
import { authApi } from "../../api/client";
import { CorpSetuLogo } from "../../components/CorpSetuLogo";

export const ForgotPasswordPage: React.FC = () => {
  const [step, setStep] = useState<"email" | "verify" | "done">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authApi.forgotPassword({ email: email.trim() });
      if (res?.dev_code) {
        setDevCode(res.dev_code);
      }
      setStep("verify");
    } catch (err: any) {
      setError(err?.message || "Could not send recovery code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }
    setLoading(true);
    try {
      await authApi.resetPassword({
        email: email.trim(),
        token: code.trim(),
        new_password: newPassword,
      });
      setStep("done");
    } catch (err: any) {
      setError(err?.message || "Invalid or expired reset code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 transition-colors">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <CorpSetuLogo size="lg" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">Reset Password</h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
            {step === "email"
              ? "Enter your registered email to receive a 6-digit reset code"
              : step === "verify"
              ? `Enter the 6-digit code sent to ${email}`
              : "Your CorpSetu password has been updated"}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === "done" ? (
          <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-3 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="font-bold">Password reset complete! You can now sign in with your new password.</p>
            <Link to="/login" className="corpsetu-btn-navy text-xs py-2.5 px-5 inline-flex font-bold">
              Go to Sign In
            </Link>
          </div>
        ) : step === "verify" ? (
          <form onSubmit={handleResetPassword} className="space-y-4" autoComplete="off">
            {devCode && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 text-center">
                Recovery Code (Sandbox): <strong className="font-mono text-sm tracking-widest">{devCode}</strong>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">6-Digit Reset Code</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter 6-digit code"
                  className="w-full glass-input !pl-11 focus:!border-[#C59B27] font-mono tracking-widest"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">New Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="w-full glass-input !pl-11 !pr-11 focus:!border-[#C59B27]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#0B2559] dark:hover:text-[#E5B842] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full corpsetu-btn-navy justify-center text-xs py-3 shadow-md font-bold cursor-pointer"
            >
              {loading ? "Updating Password..." : "Confirm New Password"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRequestCode} className="space-y-4" autoComplete="off">
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  className="w-full glass-input !pl-11 focus:!border-[#C59B27]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full corpsetu-btn-navy justify-center text-xs py-3 shadow-md font-bold cursor-pointer"
            >
              {loading ? "Sending Code..." : "Send Reset Code"}
            </button>
          </form>
        )}

        <div className="text-center pt-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
          Remember your password?{" "}
          <Link to="/login" className="text-[#C59B27] dark:text-[#E5B842] font-bold hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
