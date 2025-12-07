'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/lib/language-context";
import { updateProfile } from "@/actions/portfolio";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export function ProfileForm({ profile }: { profile: any }) {
  const { dict } = useLanguage();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const data = {
        name: formData.get('name') as string,
        slogan: formData.get('slogan') as string,
        about: formData.get('about') as string,
        avatarUrl: formData.get('avatarUrl') as string,
        email: formData.get('email') as string,
        githubUrl: formData.get('githubUrl') as string || undefined,
        linkedinUrl: formData.get('linkedinUrl') as string || undefined,
        twitterUrl: formData.get('twitterUrl') as string || undefined,
        resumeUrl: formData.get('resumeUrl') as string || undefined,
    };

    try {
        const result = await updateProfile(data);
        if (result.success) {
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        }
    } catch (error) {
        console.error(error);
        setMessage({ type: 'error', text: 'Failed to save profile. Please check your inputs.' });
    } finally {
        setIsSaving(false);
    }
  }

  return (
    <Card>
        <CardHeader>
          <CardTitle>{dict.admin.profile}</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
                {message && (
                    <div className={`p-3 rounded-md text-sm ${message.type === 'success' ? 'bg-green-50 text-green-900 border border-green-200' : 'bg-red-50 text-red-900 border border-red-200'}`}>
                        {message.text}
                    </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">{dict.admin.forms.name}</Label>
                        <Input id="name" name="name" defaultValue={profile?.name} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">{dict.admin.forms.email}</Label>
                        <Input id="email" name="email" type="email" defaultValue={profile?.email} required />
                    </div>
                </div>

                <div className="space-y-2">
                        <Label htmlFor="slogan">{dict.admin.forms.slogan}</Label>
                        <Input id="slogan" name="slogan" defaultValue={profile?.slogan} />
                </div>

                <div className="space-y-2">
                        <Label htmlFor="about">{dict.admin.forms.about}</Label>
                        <Textarea id="about" name="about" className="min-h-[200px] font-mono text-sm" defaultValue={profile?.about} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="avatarUrl">{dict.admin.forms.avatarUrl}</Label>
                        <Input id="avatarUrl" name="avatarUrl" defaultValue={profile?.avatarUrl} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="resumeUrl">{dict.admin.forms.resumeUrl}</Label>
                        <Input id="resumeUrl" name="resumeUrl" defaultValue={profile?.resumeUrl || ''} />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="githubUrl">{dict.admin.forms.githubUrl}</Label>
                        <Input id="githubUrl" name="githubUrl" defaultValue={profile?.githubUrl || ''} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="linkedinUrl">{dict.admin.forms.linkedinUrl}</Label>
                        <Input id="linkedinUrl" name="linkedinUrl" defaultValue={profile?.linkedinUrl || ''} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="twitterUrl">{dict.admin.forms.twitterUrl}</Label>
                        <Input id="twitterUrl" name="twitterUrl" defaultValue={profile?.twitterUrl || ''} />
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                {dict.admin.actions.saving}
                            </>
                        ) : dict.admin.actions.save}
                    </Button>
                </div>
            </form>
        </CardContent>
      </Card>
  );
}
