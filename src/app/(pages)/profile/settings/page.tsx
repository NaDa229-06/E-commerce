import { getServerSession } from "next-auth";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { authOptions } from "@/next-auth/nextauth";
import { verifyToken } from "./_api/verifyToken";
import ChangePasswordForm from "./_components/ChangePasswordForm";
import ProfileForm from "./_components/ProfileForm";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    // The data needs the user's cookie, so it loads inside Suspense (spinner first)
    <Suspense fallback={<Loading text="Loading settings..." />}>
      <SettingsContent />
    </Suspense>
  );
}

async function SettingsContent() {
  const session = await getServerSession(authOptions);
  const tokenData = await verifyToken(); // gives us the user id and role

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <ProfileForm name={session?.user.name ?? ""} />

        {/* Account Information */}
        <div className="space-y-4 border-t border-gray-100 bg-gray-50 p-8">
          <h3 className="text-lg font-bold text-gray-800">Account Information</h3>
          <div className="flex items-center justify-between gap-4 text-gray-600">
            <span>User ID</span>
            <span className="break-all font-mono text-sm text-gray-800">{tokenData?.decoded.id ?? "-"}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-gray-600">
            <span>Role</span>
            <span className="rounded-lg bg-green-50 px-3 py-1 capitalize text-green-700">{tokenData?.decoded.role ?? "-"}</span>
          </div>
        </div>
      </div>

      <ChangePasswordForm />
    </div>
  );
}
