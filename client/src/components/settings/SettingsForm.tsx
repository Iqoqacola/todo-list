"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Settings } from "lucide-react";

import LogoutButton from "../ui/LogoutButton";

const API_URL = "http://localhost:3000";

type SettingsFormProps = {
  user: {
    full_name: string;
    email: string;
  };
};

type Feedback = {
  type: "error" | "success";
  message: string;
} | null;

const inputClass =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100";

const labelClass = "mb-2 block text-sm font-medium text-slate-700";

const buttonClass =
  "rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50";

const FeedbackText = ({ feedback }: { feedback: Feedback }) => {
  if (!feedback) return null;

  return (
    <p
      className={`mt-4 text-sm ${
        feedback.type === "error" ? "text-red-500" : "text-emerald-600"
      }`}
    >
      {feedback.message}
    </p>
  );
};

export default function SettingsForm({ user }: SettingsFormProps) {
  const router = useRouter();

  const [fullName, setFullName] = useState(user.full_name);
  const [email, setEmail] = useState(user.email);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<Feedback>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<Feedback>(null);

  const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setProfileLoading(true);
    setProfileFeedback(null);

    try {
      const response = await fetch(`${API_URL}/api/users/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ full_name: fullName, email }),
      });

      const json = await response.json();

      if (!response.ok) {
        setProfileFeedback({
          type: "error",
          message: json.error || "Failed to update profile",
        });
        return;
      }

      setProfileFeedback({ type: "success", message: json.message });

      // Re-render the server layout so the topbar shows the new name.
      router.refresh();
    } catch (err) {
      console.error("Update profile failed:", err);
      setProfileFeedback({
        type: "error",
        message: "Failed to connect to server",
      });
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setPasswordFeedback(null);

    if (newPassword !== confirmPassword) {
      setPasswordFeedback({ type: "error", message: "Passwords do not match" });
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/users/me/password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
          confirm_password: confirmPassword,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        setPasswordFeedback({
          type: "error",
          message: json.error || "Failed to update password",
        });
        return;
      }

      setPasswordFeedback({ type: "success", message: json.message });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error("Update password failed:", err);
      setPasswordFeedback({
        type: "error",
        message: "Failed to connect to server",
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="w-full min-w-0 px-6 py-6 lg:px-8 xl:px-10">
      {/* HEADER */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100">
          <Settings size={20} className="text-slate-600" />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Settings</h1>

          <p className="mt-1 text-sm text-slate-400">
            Manage your profile and password.
          </p>
        </div>
      </div>

      <div className="grid max-w-3xl gap-6">
        {/* PROFILE */}
        <form
          onSubmit={handleProfileSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5"
        >
          <h2 className="text-sm font-semibold text-slate-700">Profile</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="full-name" className={labelClass}>
                Full name
              </label>

              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputClass}
              />
            </div>
          </div>

          <FeedbackText feedback={profileFeedback} />

          <div className="mt-6 flex justify-end">
            <button type="submit" disabled={profileLoading} className={buttonClass}>
              {profileLoading ? "Saving..." : "Save profile"}
            </button>
          </div>
        </form>

        {/* PASSWORD */}
        <form
          onSubmit={handlePasswordSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5"
        >
          <h2 className="text-sm font-semibold text-slate-700">Password</h2>

          <div className="mt-5 grid gap-4">
            <div>
              <label htmlFor="current-password" className={labelClass}>
                Current password
              </label>

              <input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                autoComplete="current-password"
                className={inputClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="new-password" className={labelClass}>
                  New password
                </label>

                <input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="confirm-password" className={labelClass}>
                  Confirm new password
                </label>

                <input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <FeedbackText feedback={passwordFeedback} />

          <div className="mt-6 flex justify-end">
            <button type="submit" disabled={passwordLoading} className={buttonClass}>
              {passwordLoading ? "Saving..." : "Update password"}
            </button>
          </div>
        </form>

        {/* ACCOUNT */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-700">Account</h2>

          <p className="mt-1 text-xs text-slate-400">
            Sign out of Prioritix on this device.
          </p>

          <div className="mt-4 w-fit">
            <LogoutButton />
          </div>
        </div>
      </div>
    </div>
  );
}
