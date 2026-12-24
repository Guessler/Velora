import SignInForm from "@/components/auth/SignInForm";
import { getSafeRedirectPath } from "@/lib/redirects";

export default async function SignInPage({
  searchParams,
}: PageProps<"/auth/sign-in">) {
  const params = await searchParams;
  const next = getSafeRedirectPath(
    typeof params.next === "string" ? params.next : null,
  );

  return (
    <div className="flex items-center justify-center">
      <SignInForm next={next} />
    </div>
  );
}
