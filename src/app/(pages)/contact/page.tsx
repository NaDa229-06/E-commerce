import type { Metadata } from "next";
import Link from "next/link";
import {
  ClockIcon,
  FacebookLineIcon,
  HeadsetIcon,
  HelpIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TwitterIcon,
} from "@/components/ui/Icons";
import ContactForm from "./_components/ContactForm";

export const metadata: Metadata = { title: "Contact Us" };

const contactCards = [
  { title: "Phone", text: "Mon-Fri from 8am to 6pm", value: "+1 (800) 123-4567", href: "tel:+18001234567", icon: PhoneIcon },
  { title: "Email", text: "We'll respond within 24 hours", value: "support@freshcart.com", href: "mailto:support@freshcart.com", icon: MailIcon },
];

const socialLinks = [
  { name: "Facebook", icon: FacebookLineIcon },
  { name: "Twitter", icon: TwitterIcon },
  { name: "Instagram", icon: InstagramIcon },
  { name: "LinkedIn", icon: LinkedinIcon },
];

const cardClass = "flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm";
const iconClass = "grid size-12 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600";

export default function ContactPage() {
  return (
    <>
      {/* Green header */}
      <section className="bg-linear-to-r from-green-600 via-green-500 to-green-400 py-12 text-white">
        <div className="container">
          <p className="text-sm text-white/80">
            <Link href="/" className="hover:text-white">Home</Link> / <span className="text-white">Contact Us</span>
          </p>
          <div className="mt-6 flex items-center gap-5">
            <span className="grid size-16 place-items-center rounded-2xl bg-white/20 shadow-lg">
              <HeadsetIcon className="size-8" />
            </span>
            <div>
              <h1 className="text-4xl font-bold">Contact Us</h1>
              <p className="mt-1 text-lg text-white/90">We&apos;d love to hear from you. Get in touch with our team.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container grid items-start gap-8 py-10 lg:grid-cols-[320px_1fr]">
        {/* Left: contact info */}
        <div className="space-y-5">
          {contactCards.map((card) => (
            <div key={card.title} className={cardClass}>
              <span className={iconClass}><card.icon className="size-5" /></span>
              <div>
                <h3 className="font-semibold text-gray-800">{card.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{card.text}</p>
                <a href={card.href} className="mt-2 block text-green-600 hover:underline">{card.value}</a>
              </div>
            </div>
          ))}

          <div className={cardClass}>
            <span className={iconClass}><MapPinIcon className="size-5" /></span>
            <div>
              <h3 className="font-semibold text-gray-800">Office</h3>
              <p className="mt-1 text-sm text-gray-500">123 Commerce Street<br />New York, NY 10001<br />United States</p>
            </div>
          </div>

          <div className={cardClass}>
            <span className={iconClass}><ClockIcon className="size-5" /></span>
            <div>
              <h3 className="font-semibold text-gray-800">Business Hours</h3>
              <p className="mt-1 text-sm text-gray-500">Monday - Friday: 8am - 6pm<br />Saturday: 9am - 4pm<br />Sunday: Closed</p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-gray-800">Follow Us</h3>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="grid size-10 place-items-center rounded-full bg-gray-100 text-gray-600 hover:bg-green-600 hover:text-white"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: form + help box */}
        <div className="space-y-8">
          <ContactForm />

          <div className="flex gap-4 rounded-2xl border border-green-100 bg-green-50 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-green-600 shadow-sm">
              <HelpIcon className="size-5" />
            </span>
            <div>
              <h3 className="font-semibold text-gray-800">Looking for quick answers?</h3>
              <p className="mt-1 text-sm text-gray-600">
                Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.
              </p>
              <Link href="#" className="mt-3 inline-block text-sm font-medium text-green-600 hover:underline">
                Visit Help Center →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
