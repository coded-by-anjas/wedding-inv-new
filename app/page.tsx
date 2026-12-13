import { Suspense } from "react";
import { InvitationView } from "@/components/InvitationView";
import { parseGuestName } from "@/lib/guest";

type SP = Promise<{ to?: string | string[] }>;

async function HomeContent({ searchParams }: { searchParams: SP }) {
  const { to } = await searchParams;
  return <InvitationView guestName={parseGuestName(Array.isArray(to) ? to[0] : to)} />;
}

// Halaman utama tanpa nama tamu: "/". Juga mendukung "/?to=Budi+Santoso".
export default function Home({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#491311]" />}>
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
