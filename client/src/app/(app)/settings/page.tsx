import { redirect } from "next/navigation";
import { verifyAuth } from "../../../lib/auth";

import SettingsForm from "../../../components/settings/SettingsForm";

export default async function SettingsPage() {
  const user = await verifyAuth();

  if (!user) {
    redirect("/api/auth/invalid");
  }

  return <SettingsForm user={user} />;
}
