import { ProfileForm } from '@/components/profile/profile-form';

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline">Health Profile</h1>
        <p className="text-muted-foreground">
          Manage your health conditions, allergies, and dietary preferences.
        </p>
      </div>
      <ProfileForm />
    </div>
  );
}
