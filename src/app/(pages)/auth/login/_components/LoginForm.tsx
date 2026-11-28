import Link from "next/link";
import { FacebookIcon, GoogleIcon, LockIcon, MailIcon, ShieldIcon, StarIcon, UsersIcon } from "@/components/ui/Icons";

// Login form: design only for now. Later we will add react-hook-form + zod here (like RegisterForm)
export default function LoginForm() {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg">
      <p className="text-center text-3xl font-bold">
        <span className="text-green-600">Fresh</span>
        <span className="text-gray-800">Cart</span>
      </p>
      <h1 className="mt-2 text-center text-2xl font-bold text-gray-800">Welcome Back!</h1>
      <p className="mt-1 text-center text-gray-600">Sign in to continue your fresh shopping experience</p>

      {/* Social buttons (design only) */}
      <div className="mt-6 space-y-3">
        <button type="button" className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-3 hover:bg-gray-50">
          <GoogleIcon className="size-4" /> Continue with Google
        </button>
        <button type="button" className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 py-3 hover:bg-gray-50">
          <FacebookIcon className="size-4" /> Continue with Facebook
        </button>
      </div>

      <div className="my-6 flex items-center gap-4 text-xs text-gray-500">
        <span className="h-px flex-1 bg-gray-200" /> OR CONTINUE WITH EMAIL <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">Email Address</label>
          <div className="relative">
            <MailIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border-2 border-gray-200 py-3 pl-11 pr-4 outline-none focus:border-green-500"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-semibold text-gray-700">Password</label>
            <Link href="#" className="text-sm text-green-600 hover:underline">Forgot Password?</Link>
          </div>
          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border-2 border-gray-200 py-3 pl-11 pr-4 outline-none focus:border-green-500"
            />
          </div>
        </div>

        <label className="flex items-center gap-3 text-sm text-gray-700">
          <input type="checkbox" className="size-4 accent-green-600" /> Keep me signed in
        </label>

        <button type="submit" className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700">
          Sign In
        </button>
      </form>

      <p className="mt-8 border-t border-gray-100 pt-6 text-center text-gray-600">
        New to FreshCart?{" "}
        <Link href="/auth/register" className="font-semibold text-green-600 hover:underline">Create an account</Link>
      </p>

      <div className="mt-6 flex justify-center gap-6 text-xs text-gray-500">
        <span className="flex items-center gap-1"><ShieldIcon className="size-3.5" /> SSL Secured</span>
        <span className="flex items-center gap-1"><UsersIcon className="size-3.5" /> 50K+ Users</span>
        <span className="flex items-center gap-1"><StarIcon className="size-3.5" /> 4.9 Rating</span>
      </div>
    </div>
  );
}
