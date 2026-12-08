import { useEffect, useState } from "react";
import { Redirect } from "wouter";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar, MessageSquare, Send } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useAppTranslation } from "@/lib/app-i18n";

type Question = { id: string; question: string; response: string | null; createdAt: string };
type Appointment = { id: string; lawyerName: string; date: string; time: string; notes: string; status: string; userId: number; userName: string };
type LawyerProfile = {
  name: string;
  specialization: string;
  expertise: string[];
  experience: number;
  location: string;
  fee: number | null;
  languages: string[];
  availability: string[];
};
type LawyerProfileForm = Omit<LawyerProfile, "expertise" | "languages" | "availability" | "fee"> & {
  expertise: string;
  languages: string;
  availability: string;
  fee: string;
};

const emptyProfile: LawyerProfileForm = {
  name: "",
  specialization: "",
  expertise: "",
  experience: 0,
  location: "",
  fee: "",
  languages: "",
  availability: "",
};

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { credentials: "include", ...options, headers: { "Content-Type": "application/json", ...(options?.headers || {}) } });
  if (!response.ok) throw new Error((await response.json()).message || "Request failed");
  return response.json();
}

export default function LawyerPortal() {
  const { user } = useAuth();
  const t = useAppTranslation();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<LawyerProfileForm>(emptyProfile);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);

  if (user?.role !== "lawyer") return <Redirect to="/dashboard" />;

  const load = async () => {
    try {
      const [loadedQuestions, loadedAppointments, loadedProfile] = await Promise.all([
        api<Question[]>("/api/questions"),
        api<Appointment[]>("/api/appointments"),
        api<LawyerProfile>("/api/lawyers/profile"),
      ]);
      setQuestions(loadedQuestions);
      setAppointments(loadedAppointments);
      setProfile({
        ...loadedProfile,
        expertise: loadedProfile.expertise.join(", "),
        languages: loadedProfile.languages.join(", "),
        availability: loadedProfile.availability.join(", "),
        fee: loadedProfile.fee === null ? "" : String(loadedProfile.fee),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load lawyer workspace");
    }
  };

  useEffect(() => { void load(); }, []);

  const answer = async (id: string) => {
    const response = answers[id]?.trim();
    if (!response) return;
    await api(`/api/questions/${id}/answer`, { method: "POST", body: JSON.stringify({ response }) });
    setAnswers((current) => ({ ...current, [id]: "" }));
    await load();
  };

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileError(null);
    setProfileSaved(false);
    setProfileSaving(true);
    const toList = (value: string) => value.split(",").map((item) => item.trim()).filter(Boolean);
    try {
      const saved = await api<LawyerProfile>("/api/lawyers/profile", {
        method: "PUT",
        body: JSON.stringify({
          ...profile,
          experience: Number(profile.experience),
          fee: profile.fee.trim() ? Number(profile.fee) : null,
          expertise: toList(profile.expertise),
          languages: toList(profile.languages),
          availability: toList(profile.availability),
        }),
      });
      setProfile({
        ...saved,
        expertise: saved.expertise.join(", "),
        languages: saved.languages.join(", "),
        availability: saved.availability.join(", "),
        fee: saved.fee === null ? "" : String(saved.fee),
      });
      setProfileSaved(true);
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : "Unable to save profile");
    } finally {
      setProfileSaving(false);
    }
  };

  const updateAppointment = async (id: string, status: string) => {
    const date = status === "rescheduled" ? window.prompt("New date (YYYY-MM-DD)", "") : undefined;
    const time = status === "rescheduled" ? window.prompt("New time (HH:MM)", "") : undefined;
    if (status === "rescheduled" && (!date || !time)) return;
    await api(`/api/appointments/${id}`, { method: "PATCH", body: JSON.stringify({ status, date, time }) });
    await load();
  };

  return (
    <DashboardLayout title={t("lawyerPortal")}>
      <div className="space-y-6">
        <Card className="border-l-4 border-l-primary-600">
          <CardHeader><CardTitle>{t("lawyerWorkspace")}</CardTitle></CardHeader>
          <CardContent className="text-sm text-slate-600 dark:text-slate-300">
            {t("lawyerWorkspaceDescription")}
          </CardContent>
        </Card>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Card>
          <CardHeader>
            <CardTitle>{t("lawyerMatchingProfile")}</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t("lawyerMatchingProfileDescription")}</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={(event) => void saveProfile(event)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-name">{t("fullName")}</Label>
                  <Input id="lawyer-profile-name" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} required maxLength={120} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-specialization">{t("specialization")}</Label>
                  <Input id="lawyer-profile-specialization" value={profile.specialization} onChange={(event) => setProfile({ ...profile, specialization: event.target.value })} required maxLength={120} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-experience">{t("experienceYears")}</Label>
                  <Input id="lawyer-profile-experience" type="number" min="0" max="70" step="1" value={profile.experience} onChange={(event) => setProfile({ ...profile, experience: Number(event.target.value) })} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-location">{t("location")}</Label>
                  <Input id="lawyer-profile-location" value={profile.location} onChange={(event) => setProfile({ ...profile, location: event.target.value })} required maxLength={120} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-fee">{t("consultationFee")}</Label>
                  <Input id="lawyer-profile-fee" type="number" min="0" max="1000000" value={profile.fee} onChange={(event) => setProfile({ ...profile, fee: event.target.value })} placeholder={t("leaveBlankIfUnknown")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-expertise">{t("practiceAreas")}</Label>
                  <Input id="lawyer-profile-expertise" value={profile.expertise} onChange={(event) => setProfile({ ...profile, expertise: event.target.value })} placeholder={t("commaSeparatedValues")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lawyer-profile-languages">{t("languagesSpoken")}</Label>
                  <Input id="lawyer-profile-languages" value={profile.languages} onChange={(event) => setProfile({ ...profile, languages: event.target.value })} placeholder={t("commaSeparatedValues")} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="lawyer-profile-availability">{t("availability")}</Label>
                  <Input id="lawyer-profile-availability" value={profile.availability} onChange={(event) => setProfile({ ...profile, availability: event.target.value })} placeholder={t("availabilityExample")} />
                </div>
              </div>
              {profileError && <p className="text-sm text-red-600" role="alert">{profileError}</p>}
              {profileSaved && <p className="text-sm text-green-700 dark:text-green-400" role="status">{t("profileSaved")}</p>}
              <Button type="submit" disabled={profileSaving}>{profileSaving ? t("savingProfile") : t("saveProfile")}</Button>
            </form>
          </CardContent>
        </Card>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5" /> {t("userQuestions")}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {questions.length === 0 && <p className="text-sm text-slate-500">{t("noQuestions")}</p>}
              {questions.map((item) => (
                <div key={item.id} className="rounded-lg border p-4 space-y-3">
                  <p className="font-medium">{item.question}</p>
                  <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
                  {item.response ? <p className="text-sm text-green-700 dark:text-green-400">{item.response}</p> : (
                    <div className="space-y-2">
                      <Textarea value={answers[item.id] || ""} onChange={(event) => setAnswers((current) => ({ ...current, [item.id]: event.target.value }))} placeholder={t("writeResponse")} />
                      <Button size="sm" onClick={() => void answer(item.id)}><Send className="mr-2 h-4 w-4" />{t("respond")}</Button>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> {t("appointmentRequests")}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {appointments.length === 0 && <p className="text-sm text-slate-500">{t("noAppointments")}</p>}
              {appointments.map((appointment) => (
                <div key={appointment.id} className="rounded-lg border p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3"><div><p className="font-medium">{appointment.userName}</p><p className="text-sm text-slate-600 dark:text-slate-300">{appointment.date} {appointment.time}</p><p className="text-xs text-slate-500">{appointment.notes || t("noNotes")}</p></div><Badge variant="outline">{appointment.status}</Badge></div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" onClick={() => void updateAppointment(appointment.id, "accepted")}>{t("accept")}</Button>
                    <Button size="sm" variant="outline" onClick={() => void updateAppointment(appointment.id, "rejected")}>{t("reject")}</Button>
                    <Button size="sm" variant="outline" onClick={() => void updateAppointment(appointment.id, "rescheduled")}>{t("reschedule")}</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
