import { redirect } from "next/navigation";

export default async function ClaimRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/claims/${id}/documents`);
}
