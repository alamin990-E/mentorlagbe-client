import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import ProfielForm from "@/component/myProfile/ProfileForm";

export const instant = false;

const ProfilePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users/${session.user.id}`,
    {
      cache: "no-store",
    }
  );

  const result = await res.json();

  if (!res.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch user profile!");
  }

  const profileUser = {
    ...result.user,
    id: session.user.id,
  };

  return (
    <div className="text-center">
      <ProfielForm user={profileUser} />
    </div>
  );
};

export default ProfilePage;