"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { MapPinIcon, PlusIcon } from "@/components/ui/Icons";
import { getSingleAddress } from "../_api/getSingleAddress";
import { Address } from "../types";
import AddressCard from "./AddressCard";
import AddressModal from "./AddressModal";

export default function AddressesView({ addresses }: { addresses: Address[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // null = "Add New Address", an address = "Edit Address"
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  function openAddModal() {
    setEditingAddress(null);
    setIsModalOpen(true);
  }

  async function openEditModal(id: string) {
    const address = await getSingleAddress(id);
    if (!address) return toast.error("Could not load this address");
    setEditingAddress(address);
    setIsModalOpen(true);
  }

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">My Addresses</h2>
          <p className="mt-1 text-gray-500">Manage your saved delivery addresses</p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700"
        >
          <PlusIcon className="size-5" /> Add Address
        </button>
      </div>

      {addresses.length === 0 ? (
        // Empty state
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center">
          <span className="grid size-24 place-items-center rounded-full bg-gray-100 text-gray-400">
            <MapPinIcon className="size-10" />
          </span>
          <h3 className="mt-6 text-xl font-bold text-gray-800">No Addresses Yet</h3>
          <p className="mt-2 max-w-md text-gray-600">Add your first delivery address to make checkout faster and easier.</p>
          <button
            type="button"
            onClick={openAddModal}
            className="mt-8 flex items-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700"
          >
            <PlusIcon className="size-5" /> Add Your First Address
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          {addresses.map((address) => (
            <AddressCard key={address._id} address={address} onEdit={() => openEditModal(address._id)} />
          ))}
        </div>
      )}

      {isModalOpen && <AddressModal address={editingAddress} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
