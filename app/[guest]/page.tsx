import { Suspense } from "react";
import type { Metadata } from "next";
import { InvitationView } from "@/components/InvitationView";
import { parseGuestName } from "@/lib/guest";
import { undangan } from "@/config/invitation";

type Props = { params: Promise<{ guest: string }> };

// Undangan per tamu: /budi-santoso  atau  /Budi%20Santoso
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = parseGuestName((await params).guest);
  return { title: name ? undangan.meta.judulUntukTamu.replace("{nama}", name) : undangan.meta.judul };
}

async function GuestContent({ params }: Props) {
  const { guest } = await params;
  return <InvitationView guestName={parseGuestName(guest)} />;
}

export default function GuestPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#491311]" />}>
      <GuestContent params={params} />
    </Suspense>
  );
}
