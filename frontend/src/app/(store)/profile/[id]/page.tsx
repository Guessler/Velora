import { notFound, redirect } from "next/navigation";

import { requireSession } from "@/lib/dal";

export default async function ProfileByIdPage({
  params,
}: PageProps<"/profile/[id]">) {
  const { id } = await params;
  const user = await requireSession(`/profile/${id}`);

  if (user.id === id) {
    redirect("/profile");
  }

  notFound();
}
