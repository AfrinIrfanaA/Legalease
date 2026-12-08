import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AuthLayout from "@/components/layouts/AuthLayout";
import { useAuth } from "@/hooks/use-auth";
import { isValidID } from "@/lib/utils";
import { useState } from "react";
import { useAppTranslation, useIdentityTypeTranslation } from "@/lib/app-i18n";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  idType: z.enum(["aadhar", "voter"]),
  id: z.string().min(1, "ID is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const t = useAppTranslation();
  const identityLabel = useIdentityTypeTranslation();
  const [_, setLocation] = useLocation();
  const { registerMutation } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      idType: "aadhar",
      id: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    setError(null);
    
    // Validate ID format based on type
    if (!isValidID(data.idType, data.id)) {
      setError(`Invalid ${data.idType === 'aadhar' ? 'Aadhar Card' : 'Voter ID'} format`);
      return;
    }

    // Attempt registration
    try {
      registerMutation.mutate({
        username: data.id,
        password: data.password,
        idType: data.idType === "voter" ? "voterid" : "aadhar",
        idNumber: data.id,
        role: "user",
      }, { onSuccess: () => setLocation("/dashboard") });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again.");
    }
  };

  return (
    <AuthLayout>
      <Tabs defaultValue="register" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="login" onClick={() => setLocation("/login")}>{t("login")}</TabsTrigger>
          <TabsTrigger value="register">{t("register")}</TabsTrigger>
        </TabsList>
        
        <TabsContent value="register" className="bg-white dark:bg-slate-800 rounded-b-xl shadow-lg p-6 space-y-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                        <FormLabel>{t("fullName")}</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder={t("fullName")}
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="idType"
                render={({ field }) => (
                  <FormItem>
                        <FormLabel>{t("idType")}</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700">
                          <SelectValue placeholder={t("selectIdType")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="aadhar">{identityLabel("aadhar")}</SelectItem>
                        <SelectItem value="voter">{identityLabel("voterid")}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="id"
                render={({ field }) => (
                  <FormItem>
                        <FormLabel>{t("idNumber")}</FormLabel>
                    <FormControl>
                      <Input 
                        autoComplete="username"
                        placeholder={t("idNumber")}
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                        {...field} 
                      />
                    </FormControl>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Example: 123456789012 (Aadhar) or TN98XXXX (Voter ID)
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                        <FormLabel>{t("password")}</FormLabel>
                    <FormControl>
                      <Input 
                        type="password"
                        autoComplete="new-password"
                        placeholder={t("createPassword")}
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                        <FormLabel>{t("confirmPassword")}</FormLabel>
                    <FormControl>
                      <Input 
                        type="password"
                        autoComplete="new-password"
                        placeholder="Confirm your password" 
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}
              
              <Button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg">
                Register
              </Button>
            </form>
          </Form>
        </TabsContent>
      </Tabs>
    </AuthLayout>
  );
}
