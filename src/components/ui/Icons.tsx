// Simple SVG icons. Use them like: <CartIcon className="size-5" />

type IconProps = { className?: string };

function Icon({ path, className = "size-5" }: IconProps & { path: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export const CartIcon = (props: IconProps) => (
  <Icon {...props} path="M3 3h2l2.2 12.2a2 2 0 0 0 2 1.6h9.5a2 2 0 0 0 1.9-1.4L22 8H6M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
);
export const HeartIcon = (props: IconProps) => (
  <Icon {...props} path="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
);
export const SearchIcon = (props: IconProps) => (
  <Icon {...props} path="M21 21l-4.35-4.35M18.5 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z" />
);
export const UserIcon = (props: IconProps) => (
  <Icon {...props} path="M20 21a8 8 0 0 0-16 0M12 11a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
);
export const MenuIcon = (props: IconProps) => <Icon {...props} path="M4 6h16M4 12h16M4 18h16" />;
export const CloseIcon = (props: IconProps) => <Icon {...props} path="M6 6l12 12M18 6L6 18" />;
export const PlusIcon = (props: IconProps) => <Icon {...props} path="M12 5v14M5 12h14" />;
export const EyeIcon = (props: IconProps) => (
  <Icon {...props} path="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
);
export const CompareIcon = (props: IconProps) => (
  <Icon {...props} path="M4 4v5h5M20 20v-5h-5M5.5 15a7 7 0 0 0 12.4 1.5M18.5 9A7 7 0 0 0 6.1 7.5" />
);
export const ArrowRightIcon = (props: IconProps) => <Icon {...props} path="M5 12h14M13 6l6 6-6 6" />;
export const ChevronLeftIcon = (props: IconProps) => <Icon {...props} path="M15 18l-6-6 6-6" />;
export const ChevronRightIcon = (props: IconProps) => <Icon {...props} path="M9 18l6-6-6-6" />;
export const TruckIcon = (props: IconProps) => (
  <Icon {...props} path="M3 7h11v10H3zM14 11h4l3 3v3h-7zM7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
);
export const ShieldIcon = (props: IconProps) => (
  <Icon {...props} path="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11zM9 11l2 2 4-4" />
);
export const ReturnIcon = (props: IconProps) => (
  <Icon {...props} path="M3 12a9 9 0 1 0 9-9 9.2 9.2 0 0 0-6.4 2.6L3 8M3 3v5h5" />
);
export const HeadsetIcon = (props: IconProps) => (
  <Icon {...props} path="M3 14v-2a9 9 0 0 1 18 0v2M3 14v4a2 2 0 0 0 2 2h2v-8H5a2 2 0 0 0-2 2zm18 0v4a2 2 0 0 1-2 2h-2v-8h2a2 2 0 0 1 2 2z" />
);
export const PhoneIcon = (props: IconProps) => (
  <Icon {...props} path="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
);
export const MailIcon = (props: IconProps) => (
  <Icon {...props} path="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6" />
);
export const GiftIcon = (props: IconProps) => (
  <Icon {...props} path="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zm0 0h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" />
);
export const BoxIcon = (props: IconProps) => (
  <Icon {...props} path="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" />
);
export const ChevronDownIcon = (props: IconProps) => <Icon {...props} path="M6 9l6 6 6-6" />;
export const HomeIcon = (props: IconProps) => <Icon {...props} path="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />;
export const CheckIcon = (props: IconProps) => <Icon {...props} path="M5 12l5 5L20 7" />;
export const MinusIcon = (props: IconProps) => <Icon {...props} path="M5 12h14" />;
export const BoltIcon = (props: IconProps) => <Icon {...props} path="M13 2L4 14h7l-1 8 9-12h-7z" />;
export const FilterIcon = (props: IconProps) => <Icon {...props} path="M3 4h18l-7 8v6l-4 2v-8z" />;
export const ShareIcon = (props: IconProps) => (
  <Icon {...props} path="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
);
export const StarIcon = (props: IconProps) => (
  <svg aria-hidden="true" className={props.className ?? "size-5"} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9 7.1 14l-5-4.8 6.9-.9z" />
  </svg>
);
export const ArrowLeftIcon = (props: IconProps) => <Icon {...props} path="M19 12H5M11 6l-6 6 6 6" />;
export const FolderIcon = (props: IconProps) => (
  <Icon {...props} path="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
);
export const TagIcon = (props: IconProps) => (
  <Icon {...props} path="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01" />
);
export const LockIcon = (props: IconProps) => (
  <Icon {...props} path="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />
);
export const UserPlusIcon = (props: IconProps) => (
  <Icon {...props} path="M16 21a7 7 0 0 0-14 0M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M16 11h6" />
);
export const UsersIcon = (props: IconProps) => (
  <Icon {...props} path="M16 21a6 6 0 0 0-12 0M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21a6 6 0 0 0-4-5.6M16 3.1a4 4 0 0 1 0 7.8" />
);

// Brand logos (colored, so they don't use "currentColor")
export const GoogleIcon = ({ className = "size-5" }: IconProps) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
    <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.3 12 2.3 6.6 2.3 2.3 6.6 2.3 12s4.3 9.7 9.7 9.7c5.6 0 9.3-3.9 9.3-9.5 0-.6-.1-1.1-.2-1.6H12z" />
  </svg>
);
export const FacebookIcon = ({ className = "size-5" }: IconProps) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path fill="#fff" d="M13.4 21.9v-7.1h2.4l.4-2.8h-2.8v-1.8c0-.8.2-1.4 1.4-1.4h1.5V6.3c-.3 0-1.1-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V12H8v2.8h2.4v7.1h3z" />
  </svg>
);
export const UserCircleIcon = (props: IconProps) => (
  <Icon {...props} path="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6.2 18.6a6.5 6.5 0 0 1 11.6 0" />
);
export const AddressIcon = (props: IconProps) => (
  <Icon {...props} path="M5 3h14v18H5zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8.5 16a3.5 3.5 0 0 1 7 0" />
);
export const SettingsIcon = (props: IconProps) => (
  <Icon {...props} path="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
);
export const SignOutIcon = (props: IconProps) => (
  <Icon {...props} path="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
);
export const MapPinIcon = (props: IconProps) => (
  <Icon {...props} path="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
);
export const PencilIcon = (props: IconProps) => (
  <Icon {...props} path="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />
);
export const TrashIcon = (props: IconProps) => (
  <Icon {...props} path="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6" />
);
export const CityIcon = (props: IconProps) => (
  <Icon {...props} path="M3 21h18M5 21V7l6-3v17M11 21V9h8v12M8 9v.01M8 13v.01M8 17v.01M14 13h2M14 17h2" />
);
export const KeyIcon = (props: IconProps) => (
  <Icon {...props} path="M15 7a4 4 0 1 1-3.9 4.9L3 20v-3h3v-3h3l2.1-2.1A4 4 0 0 1 15 7zM16 9h.01" />
);
export const EyeOffIcon = (props: IconProps) => (
  <Icon {...props} path="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
);
export const SaveIcon = (props: IconProps) => (
  <Icon {...props} path="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v5h8V3M7 21v-7h10v7" />
);
export const DatabaseIcon = (props: IconProps) => (
  <Icon {...props} path="M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
);
export const ClockIcon = (props: IconProps) => (
  <Icon {...props} path="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2" />
);
export const CookieIcon = (props: IconProps) => (
  <Icon {...props} path="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5zM8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01" />
);
export const CardIcon = (props: IconProps) => (
  <Icon {...props} path="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4" />
);
export const FileTextIcon = (props: IconProps) => (
  <Icon {...props} path="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" />
);
export const IdCardIcon = (props: IconProps) => (
  <Icon {...props} path="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.5 16a3.5 3.5 0 0 1 7 0M15 9h3M15 13h3" />
);
export const SendIcon = (props: IconProps) => <Icon {...props} path="M22 2L11 13M22 2l-7 20-4-9-9-4z" />;
export const HelpIcon = (props: IconProps) => (
  <Icon {...props} path="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" />
);
export const FacebookLineIcon = (props: IconProps) => (
  <Icon {...props} path="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
);
export const TwitterIcon = (props: IconProps) => (
  <Icon {...props} path="M23 3a10.9 10.9 0 0 1-3.1 1.5 4.5 4.5 0 0 0-7.9 3v1A10.7 10.7 0 0 1 3 4s-4 9 5 13a11.6 11.6 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.1-.8A7.7 7.7 0 0 0 23 3z" />
);
export const InstagramIcon = (props: IconProps) => (
  <Icon {...props} path="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4zM17.5 6.5h.01" />
);
export const LinkedinIcon = (props: IconProps) => (
  <Icon {...props} path="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
);
export const BookmarkIcon = (props: IconProps) => <Icon {...props} path="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />;
export const InfoIcon = (props: IconProps) => (
  <Icon {...props} path="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01" />
);
export const CashIcon = (props: IconProps) => (
  <Icon {...props} path="M3 6h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 12h.01M18 12h.01" />
);
export const CalendarIcon = (props: IconProps) => (
  <Icon {...props} path="M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18" />
);
export const BagIcon = (props: IconProps) => (
  <Icon {...props} path="M6 7h12l1 14H5zM9 7V6a3 3 0 0 1 6 0v1" />
);
export const AppleIcon = (props: IconProps) => (
  <Icon {...props} path="M16 13c0-2 1.6-3 1.7-3a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7A3.9 3.9 0 0 0 6 10.4c-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2s1.4-.6 2.5-.6 1.5.6 2.5.6 1.7-1 2.4-2a8 8 0 0 0 1.1-2.2A3.4 3.4 0 0 1 16 13zM14.3 6.5A3.4 3.4 0 0 0 15 4a3.5 3.5 0 0 0-2.3 1.2 3.2 3.2 0 0 0-.8 2.4 2.9 2.9 0 0 0 2.4-1.1z" />
);
export const PlayIcon = (props: IconProps) => <Icon {...props} path="M5 3l14 9-14 9z" />;
