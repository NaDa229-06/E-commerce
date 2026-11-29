"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { CityIcon, MapPinIcon, PencilIcon, PhoneIcon, TrashIcon } from "@/components/ui/Icons";
import { removeAddress } from "../_api/removeAddress";
import { Address } from "../types";

type Props = {
  address: Address;
  onEdit: () => void;
};

export default function AddressCard({ address, onEdit }: Props) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this address?")) return;

    setIsDeleting(true);
    const result = await removeAddress(address._id);
    setIsDeleting(false);

    if (result.ok) toast.success(result.message);
    else toast.error(result.message);
  }

  return (
    <div className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600">
        <MapPinIcon className="size-6" />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold text-gray-800">{address.name}</h3>
        <p className="mt-1 wrap-break-word text-gray-600">{address.details}</p>
        <div className="mt-4 flex flex-wrap gap-5 text-gray-500">
          <span className="flex items-center gap-2"><PhoneIcon className="size-4" /> {address.phone}</span>
          <span className="flex items-center gap-2"><CityIcon className="size-4" /> {address.city}</span>
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          aria-label="Edit address"
          onClick={onEdit}
          className="grid size-11 place-items-center rounded-xl bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-600"
        >
          <PencilIcon className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Delete address"
          onClick={handleDelete}
          disabled={isDeleting}
          className="grid size-11 place-items-center rounded-xl bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
        >
          <TrashIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
