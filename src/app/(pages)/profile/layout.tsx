import Link from "next/link";
import { UserIcon } from "@/components/ui/Icons";
import ProfileSidebar from "./_components/ProfileSidebar";

// Shared design for every page inside /profile (Addresses, Settings)
export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Green header */}
      <section className="bg-linear-to-r from-green-600 via-green-500 to-green-400 py-12 text-white">
        <div className="container">
          <p className="text-sm text-white/80">
            <Link href="/" className="hover:text-white">Home</Link> / <span className="text-white">My Account</span>
          </p>
          <div className="mt-6 flex items-center gap-5">
            <span className="grid size-20 place-items-center rounded-2xl bg-white/20 shadow-lg">
              <UserIcon className="size-9" />
            </span>
            <div>
              <h1 className="text-4xl font-bold">My Account</h1>
              <p className="mt-1 text-lg text-white/90">Manage your addresses and account settings</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container grid gap-8 py-10 lg:grid-cols-[360px_1fr]">
        <ProfileSidebar />
        <div>{children}</div>
      </section>
    </>
  );
}
