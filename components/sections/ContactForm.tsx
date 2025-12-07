'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { submitMessage } from "@/actions/portfolio";
import { useState } from "react";
import { useLanguage } from "@/lib/language-context";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  content: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
  const { dict } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await submitMessage(data);
      setIsSuccess(true);
      reset();
    } catch (error) {
      console.error("Failed to submit message", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="container py-8 md:py-12 lg:py-24 max-w-xl">
      <Card>
        <CardHeader>
            <CardTitle>{dict.contact.title}</CardTitle>
            <CardDescription>
                {dict.contact.description}
            </CardDescription>
        </CardHeader>
        <CardContent>
            {isSuccess ? (
                <div className="bg-green-50 text-green-900 p-4 rounded-md border border-green-200">
                    {dict.contact.success}
                    <Button variant="link" onClick={() => setIsSuccess(false)} className="pl-2">{dict.contact.sendAnother}</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Input placeholder={dict.contact.namePlaceholder} {...register("name")} />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                    <Input type="email" placeholder={dict.contact.emailPlaceholder} {...register("email")} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                </div>
                <div className="space-y-2">
                    <Textarea placeholder={dict.contact.messagePlaceholder} className="min-h-[120px]" {...register("content")} />
                    {errors.content && <p className="text-sm text-destructive">{errors.content.message}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? dict.contact.sending : dict.contact.send}
                </Button>
                </form>
            )}
        </CardContent>
      </Card>
    </section>
  );
}
