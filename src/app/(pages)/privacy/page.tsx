import type { Metadata } from "next";
import {
  ClockIcon,
  CookieIcon,
  DatabaseIcon,
  LockIcon,
  MailIcon,
  SettingsIcon,
  ShareIcon,
  ShieldIcon,
  UserIcon,
} from "@/components/ui/Icons";
import LegalPage, { LegalArticle } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

const articles: LegalArticle[] = [
  {
    title: "Information We Collect",
    icon: DatabaseIcon,
    points: [
      { label: "Personal Data", text: "Name, email address, phone number, and shipping address." },
      { label: "Payment Data", text: "Credit card information processed securely through our payment providers." },
      { label: "Technical Data", text: "IP address, browser type, device information, and access times." },
      { label: "Usage Data", text: "Pages viewed, products browsed, and actions taken within our platform." },
    ],
  },
  {
    title: "How We Use Your Information",
    icon: SettingsIcon,
    points: [
      { text: "To process and fulfill your orders." },
      { text: "To send order confirmations and shipping updates." },
      { text: "To provide customer support and respond to inquiries." },
      { text: "To improve our products, services, and user experience." },
      { text: "To send promotional communications (with your consent)." },
    ],
  },
  {
    title: "Data Protection",
    icon: LockIcon,
    points: [
      { text: "We implement industry-standard encryption (SSL/TLS) for all data transfers." },
      { text: "Payment information is processed by PCI-compliant payment providers." },
      { text: "We conduct regular security audits and vulnerability assessments." },
      { text: "Access to personal data is restricted to authorized personnel only." },
    ],
  },
  {
    title: "Information Sharing",
    icon: ShareIcon,
    points: [
      { text: "We do not sell, trade, or rent your personal information to third parties." },
      { text: "We may share data with trusted service providers who assist in our operations." },
      { text: "We may disclose information when required by law or to protect our rights." },
    ],
  },
  {
    title: "Your Rights",
    icon: UserIcon,
    points: [
      { label: "Access", text: "Request a copy of your personal data." },
      { label: "Rectification", text: "Request correction of inaccurate data." },
      { label: "Erasure", text: "Request deletion of your personal data." },
      { label: "Portability", text: "Request your data in a portable format." },
      { label: "Opt-out", text: "Unsubscribe from marketing communications at any time." },
    ],
  },
  {
    title: "Cookies",
    icon: CookieIcon,
    points: [
      { text: "We use cookies to enhance your browsing experience and remember preferences." },
      { text: "You can control cookie settings through your browser preferences." },
      { text: "Disabling cookies may affect the functionality of certain features." },
    ],
  },
  {
    title: "Data Retention",
    icon: ClockIcon,
    text: "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Account data is deleted within 30 days of account closure upon request.",
  },
  {
    title: "Contact Us",
    icon: MailIcon,
    text: "For questions about this Privacy Policy or to exercise your rights, contact our Data Protection Officer at",
    email: "privacy@freshcart.com",
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      icon={ShieldIcon}
      notice={{
        title: "Your Privacy Matters",
        text: "This Privacy Policy describes how FreshCart collects, uses, and protects your personal information when you use our services. We are committed to ensuring that your privacy is protected.",
        icon: ShieldIcon,
        color: "green",
      }}
      articles={articles}
      otherPage={{ name: "Terms of Service", href: "/terms" }}
    />
  );
}
