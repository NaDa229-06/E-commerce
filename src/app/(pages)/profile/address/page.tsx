import { Suspense } from "react";
import Loading from "@/app/loading";
import { getAddresses } from "./_api/getAddresses";
import AddressesView from "./_components/AddressesView";

export const metadata = { title: "My Addresses" };

export default function AddressPage() {
  return (
    // The addresses need the user's cookie, so they load inside Suspense (spinner first)
    <Suspense fallback={<Loading text="Loading addresses..." />}>
      <AddressesList />
    </Suspense>
  );
}

async function AddressesList() {
  const addresses = await getAddresses();
  return <AddressesView addresses={addresses} />;
}
