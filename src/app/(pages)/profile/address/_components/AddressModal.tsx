"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { CloseIcon } from "@/components/ui/Icons";
import { addAddress } from "../_api/addAddress";
import { removeAddress } from "../_api/removeAddress";
import { addressScheme, addressSchemeType } from "../scheme/address.scheme";
import { Address } from "../types";

type Props = {
  address: Address | null; // null = add a new address
  onClose: () => void;
};

export default function AddressModal({ address, onClose }: Props) {
  const isEdit = address !== null;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<addressSchemeType>({
    resolver: zodResolver(addressScheme),
    mode: "onTouched",
    defaultValues: {
      name: address?.name ?? "",
      details: address?.details ?? "",
      phone: address?.phone ?? "",
      city: address?.city ?? "",
    },
  });

  async function onSubmit(data: addressSchemeType) {
    // Add the address (new one, or the edited copy)
    const result = await addAddress(data);
    if (!result.ok) return toast.error(result.message);

    // The  API has no "update address", so editing = add the new copy, then remove the old one
    if (isEdit) {
      await removeAddress(address._id);
      toast.success("Address updated successfully");
    } else {
      toast.success(result.message);
    }
    onClose();
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border-2 px-4 py-3 outline-none focus:border-green-500 ${hasError ? "border-red-400" : "border-gray-200"}`;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">{isEdit ? "Edit Address" : "Add New Address"}</h2>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 place-items-center rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200">
            <CloseIcon className="size-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-gray-700">Address Name</label>
            <input id="name" placeholder="e.g. Home, Office" {...register("name")} className={inputClass(!!errors.name)} />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="details" className="mb-2 block text-gray-700">Full Address</label>
            <textarea id="details" rows={3} placeholder="Street, building, apartment..." {...register("details")} className={`resize-none ${inputClass(!!errors.details)}`} />
            {errors.details && <p className="mt-1 text-sm text-red-500">{errors.details.message}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="mb-2 block text-gray-700">Phone Number</label>
              <input id="phone" type="tel" placeholder="01xxxxxxxxx" {...register("phone")} className={inputClass(!!errors.phone)} />
              {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
            </div>
            <div>
              <label htmlFor="city" className="mb-2 block text-gray-700">City</label>
              <input id="city" placeholder="Cairo" {...register("city")} className={inputClass(!!errors.city)} />
              {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl bg-gray-100 py-3.5 font-semibold text-gray-700 hover:bg-gray-200">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-green-600 py-3.5 font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700 disabled:opacity-60"
            >
              {isSubmitting ? "Saving..." : isEdit ? "Update" : "Add Address"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
