import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { insertUserSchema } from "@shared/schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAppTranslation, useIdentityTypeTranslation } from "@/lib/app-i18n";

// Validation patterns for Aadhar and VoterID
const aadharPattern = /^\d{12}$/;
const voterIdPattern = /^[A-Z]{3}\d{7}$/;

// Create the extended schema
const formSchema = insertUserSchema.extend({
  name: z.string().optional(),
  idType: z.enum(["aadhar", "voterid"]),
  idNumber: z.string().refine((val) => {
    return val.length > 0;
  }, {
    message: "ID number is required"
  })
});
const registerSchema = formSchema.extend({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
});

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const { user, loginMutation, registerMutation } = useAuth();
  const t = useAppTranslation();
  const identityLabel = useIdentityTypeTranslation();
  const [idValidationError, setIdValidationError] = useState<string | null>(null);

  // We'll handle the redirect after all hooks are called

  const loginForm = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      idType: "aadhar",
      idNumber: "",
    },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      username: "",
      password: "",
      idType: "aadhar",
      idNumber: "",
      role: "user",
    },
  });

  // Helper to show ID field format hint based on selected ID type
  const getIdHint = (idType: string) => {
    if (idType === "aadhar") {
      return t("aadharHint");
    } else if (idType === "voterid") {
      return t("voterHint");
    }
    return "";
  };

  // Validate ID based on type
  const validateId = (idType: string, idNumber: string): boolean => {
    setIdValidationError(null);
    
    if (idType === "aadhar" && !aadharPattern.test(idNumber)) {
      setIdValidationError("Aadhar number must be 12 digits");
      return false;
    }
    
    if (idType === "voterid" && !voterIdPattern.test(idNumber)) {
      setIdValidationError("Voter ID must be in format ABC1234567");
      return false;
    }
    
    return true;
  };

  const onLoginSubmit = (data: z.infer<typeof formSchema>) => {
    if (validateId(data.idType, data.idNumber)) {
      loginMutation.mutate(data);
    }
  };

  const onRegisterSubmit = (data: z.infer<typeof registerSchema>) => {
    if (validateId(data.idType, data.idNumber)) {
      registerMutation.mutate(data);
    }
  };

  // After all hooks are called, we can redirect if the user is logged in
  if (user) {
    return <Redirect to={user.role === "lawyer" ? "/lawyer-portal" : "/"} />;
  }

  return (
    <div className="min-h-screen flex">
      {/* Form Section */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold">LawMate</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">{t("authTagline")}</p>
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "login" | "register")} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">{t("login")}</TabsTrigger>
              <TabsTrigger value="register">{t("register")}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">              
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("username")}</FormLabel>
                        <FormControl>
                          <Input 
                            autoComplete="username"
                            placeholder={t("enterUsername")}
                            className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("password")}</FormLabel>
                        <FormControl>
                          <Input 
                            type="password"
                            autoComplete="current-password"
                            placeholder={t("enterPassword")}
                            className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={loginForm.control}
                    name="idType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("idType")}</FormLabel>
                        <Select 
                          onValueChange={(value) => {
                            field.onChange(value);
                            loginForm.setValue("idNumber", ""); // Reset ID number when type changes
                            setIdValidationError(null);
                          }} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700">
                              <SelectValue placeholder={t("selectIdType")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="aadhar">{identityLabel("aadhar")}</SelectItem>
                            <SelectItem value="voterid">{identityLabel("voterid")}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={loginForm.control}
                    name="idNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("idNumber")}</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder={getIdHint(loginForm.watch("idType"))}
                            className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                            {...field} 
                            onChange={(e) => {
                              field.onChange(e);
                              if (idValidationError) {
                                // Clear error when user types
                                setIdValidationError(null);
                              }
                            }}
                          />
                        </FormControl>
                        {idValidationError ? (
                          <p className="text-sm font-medium text-destructive mt-1">{idValidationError}</p>
                        ) : (
                          <FormMessage />
                        )}
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary-600 hover:bg-primary-700 text-black font-medium py-3 px-4 rounded-lg"
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : null}
                    {t("login")}
                  </Button>
                </form>
              </Form>
            </TabsContent>

            <TabsContent value="register" className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-6">
              <Form {...registerForm}>
                <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                  <FormField
                    control={registerForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                          <FormLabel>{t("fullName")}</FormLabel>
                        <FormControl>
                          <Input placeholder={t("fullName")} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={registerForm.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("accountType")}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700">
                              <SelectValue placeholder={t("accountType")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="user">{t("legalUser")}</SelectItem>
                            <SelectItem value="lawyer">{t("lawyer")}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={registerForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("username")}</FormLabel>
                        <FormControl>
                          <Input 
                            autoComplete="username"
                            placeholder={t("chooseUsername")}
                            className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={registerForm.control}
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
                    control={registerForm.control}
                    name="idType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("idType")}</FormLabel>
                        <Select 
                          onValueChange={(value) => {
                            field.onChange(value);
                            registerForm.setValue("idNumber", ""); // Reset ID number when type changes
                            setIdValidationError(null);
                          }} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700">
                              <SelectValue placeholder={t("selectIdType")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="aadhar">{identityLabel("aadhar")}</SelectItem>
                            <SelectItem value="voterid">{identityLabel("voterid")}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={registerForm.control}
                    name="idNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("idNumber")}</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder={getIdHint(registerForm.watch("idType"))}
                            className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700"
                            {...field} 
                            onChange={(e) => {
                              field.onChange(e);
                              if (idValidationError) {
                                // Clear error when user types
                                setIdValidationError(null);
                              }
                            }}
                          />
                        </FormControl>
                        {idValidationError ? (
                          <p className="text-sm font-medium text-destructive mt-1">{idValidationError}</p>
                        ) : (
                          <FormMessage />
                        )}
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary-600 hover:bg-primary-700 text-black font-medium py-3 px-4 rounded-lg"
                    disabled={registerMutation.isPending}
                  >
                    {registerMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : null}
                    {t("register")}
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-12 items-center justify-center">
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold mb-6">{t("authHeadline")}</h2>
          <p className="text-xl mb-8">
            {t("authDescription")}
          </p>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-white/20 p-2 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">{t("authFeatureChat")}</h3>
                <p>{t("authFeatureChatDesc")}</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-white/20 p-2 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">{t("documents")}</h3>
                <p>{t("authFeatureDocsDesc")}</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-white/20 p-2 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">{t("authFeatureLawyer")}</h3>
                <p>{t("authFeatureLawyerDesc")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}