import { getProfile } from "@/actions/portfolio";
import { ProfileForm } from "@/components/admin/ProfileForm";

export default async function ProfileAdminPage() {
  const profile = await getProfile();

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Profile Settings</h1>
      </div>
      <ProfileForm profile={profile} />
    </div>
  );
}
