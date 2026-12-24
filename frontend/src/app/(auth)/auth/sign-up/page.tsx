import SignUpForm from "@/components/auth/SignUpForm";
import { getSafeRedirectPath } from "@/lib/redirects";

export default async function SignUpPage({
  searchParams,
}: PageProps<"/auth/sign-up">) {
  const params = await searchParams;
  const next = getSafeRedirectPath(
    typeof params.next === "string" ? params.next : null,
  );

  return (
    <div className="flex items-center justify-center">
      <SignUpForm next={next} />
    </div>
  );
}
