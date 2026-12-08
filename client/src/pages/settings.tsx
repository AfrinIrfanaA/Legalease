import { useEffect, useRef, useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Bell, Lock, User, Shield, Eye, EyeOff, Loader2 } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/use-auth";
import { translateSettings, type SettingsLanguage, type SettingsTranslationKey } from "@/lib/settings-i18n";

type NotificationPreferences = {
  newFeatures: boolean;
  caseUpdates: boolean;
  marketingEmails: boolean;
  documentSharing: boolean;
};

type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

type SettingsPayload = {
  theme: "light" | "dark" | "system";
  language: SettingsLanguage;
  fontSize: "small" | "medium" | "large";
  dataAnalytics: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  twoFactorEnabled: boolean;
  notifications: NotificationPreferences;
  cookiePreferences: CookiePreferences;
};

type LoginEvent = {
  timestamp: string;
  action: string;
  userAgent: string;
};

type AccountProfile = { name: string; idType: string };

const DEFAULT_SETTINGS: SettingsPayload = {
  theme: "light",
  language: "english",
  fontSize: "medium",
  dataAnalytics: true,
  emailNotifications: true,
  pushNotifications: true,
  smsNotifications: false,
  twoFactorEnabled: false,
  notifications: { newFeatures: true, caseUpdates: true, marketingEmails: false, documentSharing: true },
  cookiePreferences: { necessary: true, analytics: true, marketing: false },
};

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: "include",
    cache: "no-store",
    ...init,
    headers: { ...(init?.headers || {}), ...(init?.body ? { "Content-Type": "application/json" } : {}) },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof body.message === "string" ? body.message : `${response.status} ${response.statusText}`);
  }
  return body as T;
}

export default function Settings() {
  const { toast } = useToast();
  const { theme, setTheme, language, setLanguage } = useTheme();
  const { user } = useAuth();
  const [isIdVisible, setIsIdVisible] = useState(false);
  const [revealedIdNumber, setRevealedIdNumber] = useState<string | null>(null);
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [securityLevel, setSecurityLevel] = useState("Standard protection");
  const [notifications, setNotifications] = useState<NotificationPreferences>(DEFAULT_SETTINGS.notifications);
  const [fontSize, setFontSize] = useState<SettingsPayload["fontSize"]>(DEFAULT_SETTINGS.fontSize);
  const [dataAnalytics, setDataAnalytics] = useState(DEFAULT_SETTINGS.dataAnalytics);
  const [emailNotifications, setEmailNotifications] = useState(DEFAULT_SETTINGS.emailNotifications);
  const [pushNotifications, setPushNotifications] = useState(DEFAULT_SETTINGS.pushNotifications);
  const [smsNotifications, setSmsNotifications] = useState(DEFAULT_SETTINGS.smsNotifications);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(DEFAULT_SETTINGS.twoFactorEnabled);
  const [cookiePreferences, setCookiePreferences] = useState<CookiePreferences>(DEFAULT_SETTINGS.cookiePreferences);
  const [loginHistory, setLoginHistory] = useState<LoginEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const savingRef = useRef(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "failed">("idle");
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isCookiesOpen, setIsCookiesOpen] = useState(false);

  const t = (key: SettingsTranslationKey) => translateSettings(language, key);

  const applySettings = (saved: Partial<SettingsPayload>) => {
    const next = { ...DEFAULT_SETTINGS, ...saved };
    next.notifications = { ...DEFAULT_SETTINGS.notifications, ...saved.notifications };
    next.cookiePreferences = { ...DEFAULT_SETTINGS.cookiePreferences, ...saved.cookiePreferences, necessary: true };
    setNotifications(next.notifications);
    setLanguage(next.language);
    setFontSize(next.fontSize);
    setDataAnalytics(next.dataAnalytics);
    setEmailNotifications(next.emailNotifications);
    setPushNotifications(next.pushNotifications);
    setSmsNotifications(next.smsNotifications);
    setTwoFactorEnabled(next.twoFactorEnabled);
    setCookiePreferences(next.cookiePreferences);
    setTheme(next.theme);
    setSecurityLevel(next.twoFactorEnabled
      ? "2FA preference enabled; OTP verification is not configured"
      : "Standard protection");
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      setIsLoading(true);
      try {
        const saved = await requestJson<Partial<SettingsPayload> & { profile?: AccountProfile; securityLevel?: string }>("/api/settings");
        if (!active) return;
        applySettings(saved);
        setProfile(saved.profile || null);
        if (saved.securityLevel) setSecurityLevel(saved.securityLevel);
      } catch (error) {
        console.error("Failed to load user settings", error);
        toast({ title: t("failed"), description: t("settingsLoadFailed"), variant: "destructive" });
      } finally {
        if (active) setIsLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [user?.id]);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
  }, [fontSize, language]);

  const getCurrentPayload = (overrides: Partial<SettingsPayload> = {}): SettingsPayload => ({
    theme: overrides.theme ?? theme,
    language: overrides.language ?? language,
    fontSize: overrides.fontSize ?? fontSize,
    dataAnalytics: overrides.dataAnalytics ?? dataAnalytics,
    emailNotifications: overrides.emailNotifications ?? emailNotifications,
    pushNotifications: overrides.pushNotifications ?? pushNotifications,
    smsNotifications: overrides.smsNotifications ?? smsNotifications,
    twoFactorEnabled: overrides.twoFactorEnabled ?? twoFactorEnabled,
    notifications: { ...notifications, ...overrides.notifications },
    cookiePreferences: { ...cookiePreferences, ...overrides.cookiePreferences, necessary: true },
  });

  const saveSettings = async (overrides: Partial<SettingsPayload> = {}) => {
    if (savingRef.current) return false;
    savingRef.current = true;
    setIsSaving(true);
    setSaveStatus("idle");
    try {
      const saved = await requestJson<SettingsPayload & { updatedAt?: string }>("/api/settings", {
        method: "PUT",
        body: JSON.stringify(getCurrentPayload(overrides)),
      });
      applySettings(saved);
      setSaveStatus("saved");
      toast({ title: t("saved"), description: t("saved") });
      return true;
    } catch (error) {
      console.error("Failed to save user settings", error);
      setSaveStatus("failed");
      toast({ title: t("failed"), description: error instanceof Error ? error.message : t("failed"), variant: "destructive" });
      return false;
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  };

  const revealIdNumber = async () => {
    if (isIdVisible) {
      setIsIdVisible(false);
      setRevealedIdNumber(null);
      return;
    }
    try {
      const result = await requestJson<{ idNumber: string }>("/api/settings/id-number");
      setRevealedIdNumber(result.idNumber);
      setIsIdVisible(true);
    } catch (error) {
      console.error("Failed to reveal ID number", error);
      toast({ title: t("failed"), description: t("idLoadFailed"), variant: "destructive" });
    }
  };

  const openLoginHistory = async () => {
    setIsHistoryOpen(true);
    setIsHistoryLoading(true);
    try {
      setLoginHistory(await requestJson<LoginEvent[]>("/api/settings/login-history"));
    } catch (error) {
      console.error("Failed to load login history", error);
      toast({ title: t("failed"), description: error instanceof Error ? error.message : t("failed"), variant: "destructive" });
    } finally {
      setIsHistoryLoading(false);
    }
  };

  const changeSetting = async (patch: Partial<SettingsPayload>) => {
    const next = getCurrentPayload(patch);
    applySettings(next);
    await saveSettings(next);
  };

  return (
    <DashboardLayout title={t("settings")}>
      <div className="max-w-4xl mx-auto">
        {saveStatus !== "idle" && !isLoading && (
          <p className={`mb-4 text-sm ${saveStatus === "saved" ? "text-green-700 dark:text-green-400" : "text-red-600 dark:text-red-400"}`} role="status">
            {t(saveStatus)}
          </p>
        )}
        {isLoading ? (
          <div className="flex min-h-48 items-center justify-center gap-2 text-sm text-slate-500" role="status">
            <Loader2 className="h-4 w-4 animate-spin" />{t("loading")}
          </div>
        ) : <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="account">
              <User className="h-4 w-4 mr-2" />
              {t("account")}
            </TabsTrigger>
            <TabsTrigger value="preferences">
              <Eye className="h-4 w-4 mr-2" />
              {t("preferences")}
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2" />
              {t("notificationsTab")}
            </TabsTrigger>
          </TabsList>

          {/* Account Settings */}
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>{t("accountInfo")}</CardTitle>
                <CardDescription>{t("accountDescription")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="name">{t("fullName")}</Label>
                      <div className="mt-1 p-3 border rounded-md bg-slate-50 dark:bg-slate-800">
                        {profile?.name || user?.username || "User"}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="id-type">{t("idType")}</Label>
                      <div className="mt-1 p-3 border rounded-md bg-slate-50 dark:bg-slate-800">
                        {t(profile?.idType === "voterid" || profile?.idType === "voter" ? "voterid" : "aadhar")}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="id">{t("idNumber")}</Label>
                      <div className="flex items-center mt-1">
                        <div className="p-3 border rounded-md bg-slate-50 dark:bg-slate-800 flex-1">
                          {isIdVisible && revealedIdNumber ? revealedIdNumber : t("idHidden")}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="ml-2"
                          onClick={() => void revealIdNumber()}
                          aria-label={isIdVisible ? "Hide ID number" : "Reveal ID number"}
                          title={isIdVisible ? "Hide ID number" : "Reveal ID number"}
                        >
                          {isIdVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="security">{t("securityLevel")}</Label>
                      <div className="flex items-center mt-1 p-3 border rounded-md bg-slate-50 dark:bg-slate-800">
                        <Shield className={`h-5 w-5 mr-2 ${twoFactorEnabled ? "text-amber-500" : "text-green-500"}`} />
                        <span>{securityLevel === "Standard protection" ? t("standardProtection") : securityLevel}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-md font-medium mb-4">{t("securitySettings")}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("twoFactor")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("twoFactorDescription")}
                        </p>
                      </div>
                      <Button variant="outline" disabled={isSaving} onClick={() => void changeSetting({ twoFactorEnabled: !twoFactorEnabled })}>
                        <Lock className="h-4 w-4 mr-2" />
                        {isSaving ? t("saving") : t(twoFactorEnabled ? "disable" : "enable")}
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("loginHistory")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("loginHistoryDescription")}
                        </p>
                      </div>
                      <Button variant="outline" onClick={() => void openLoginHistory()}>{t("view")}</Button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => void saveSettings()} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{isSaving ? t("saving") : t("saveChanges")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences */}
          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle>{t("preferences")}</CardTitle>
                <CardDescription>{t("customize")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("darkMode")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("darkModeDescription")}
                      </p>
                    </div>
                    <Switch 
                      checked={theme === "dark"}
                      disabled={isSaving}
                      onCheckedChange={(checked) => void changeSetting({ theme: checked ? "dark" : "light" })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("language")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {t("languageDescription")}
                      </p>
                    </div>
                    <Select value={language} disabled={isSaving} onValueChange={(value) => void changeSetting({ language: value as SettingsLanguage })}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder={t("language")} />
                      </SelectTrigger>
                      <SelectContent>
                        {(["english", "hindi", "marathi", "tamil", "telugu"] as const).map((value) => <SelectItem key={value} value={value}>{t(value)}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("fontSize")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("fontSizeDescription")}
                      </p>
                    </div>
                    <Select value={fontSize} disabled={isSaving} onValueChange={(value) => void changeSetting({ fontSize: value as SettingsPayload["fontSize"] })}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder={t("fontSize")} />
                      </SelectTrigger>
                      <SelectContent>
                        {(["small", "medium", "large"] as const).map((value) => <SelectItem key={value} value={value}>{t(value)}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-md font-medium mb-4">{t("privacySettings")}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("dataAnalytics")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("dataAnalyticsDescription")}
                        </p>
                      </div>
                      <Switch checked={dataAnalytics} disabled={isSaving} onCheckedChange={(checked) => void changeSetting({ dataAnalytics: checked })} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("cookiesPolicy")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("cookiesDescription")}
                        </p>
                      </div>
                      <Button variant="outline" onClick={() => setIsCookiesOpen(true)}>{t("manage")}</Button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => void saveSettings()} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{isSaving ? t("saving") : t("savePreferences")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>{t("notificationSettings")}</CardTitle>
                <CardDescription>{t("notificationDescription")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("newFeatures")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {t("newFeaturesDescription")}
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.newFeatures}
                      disabled={isSaving}
                      onCheckedChange={(checked) => void changeSetting({ notifications: { ...notifications, newFeatures: checked } })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("caseUpdates")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {t("caseUpdatesDescription")}
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.caseUpdates}
                      disabled={isSaving}
                      onCheckedChange={(checked) => void changeSetting({ notifications: { ...notifications, caseUpdates: checked } })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("marketingEmails")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {t("marketingDescription")}
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.marketingEmails}
                      disabled={isSaving}
                      onCheckedChange={(checked) => void changeSetting({ notifications: { ...notifications, marketingEmails: checked } })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">{t("documentSharing")}</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {t("documentSharingDescription")}
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.documentSharing}
                      disabled={isSaving}
                      onCheckedChange={(checked) => void changeSetting({ notifications: { ...notifications, documentSharing: checked } })}
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-md font-medium mb-4">{t("delivery")}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("emailNotifications")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("emailDescription")}
                        </p>
                      </div>
                      <Switch checked={emailNotifications} disabled={isSaving} onCheckedChange={(checked) => void changeSetting({ emailNotifications: checked })} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("pushNotifications")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("pushDescription")}
                        </p>
                      </div>
                      <Switch checked={pushNotifications} disabled={isSaving} onCheckedChange={(checked) => void changeSetting({ pushNotifications: checked })} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">{t("smsNotifications")}</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t("smsDescription")}
                        </p>
                      </div>
                      <Switch checked={smsNotifications} disabled={isSaving} onCheckedChange={(checked) => void changeSetting({ smsNotifications: checked })} />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => void saveSettings()} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{isSaving ? t("saving") : t("saveNotifications")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>}
      </div>
      <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("historyTitle")}</DialogTitle>
            <DialogDescription>{t("loginHistoryDescription")}</DialogDescription>
          </DialogHeader>
          <div className="max-h-80 space-y-3 overflow-y-auto">
            {isHistoryLoading ? (
              <p className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" />{t("loadingHistory")}</p>
            ) : loginHistory.length === 0 ? (
              <p className="text-sm text-slate-500">{t("noHistory")}</p>
            ) : loginHistory.map((entry, index) => (
              <div key={`${entry.timestamp}-${index}`} className="rounded-md border p-3 text-sm">
                <div className="flex justify-between gap-3"><span className="font-medium">{entry.action}</span><time>{new Date(entry.timestamp).toLocaleString(({ english: "en-IN", hindi: "hi-IN", marathi: "mr-IN", tamil: "ta-IN", telugu: "te-IN" } as const)[language])}</time></div>
                <p className="mt-1 truncate text-xs text-slate-500" title={entry.userAgent}>{entry.userAgent}</p>
              </div>
            ))}
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setIsHistoryOpen(false)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isCookiesOpen} onOpenChange={setIsCookiesOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("cookieTitle")}</DialogTitle>
            <DialogDescription>{t("cookieDescription")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div><Label>{t("necessaryCookies")}</Label><p className="text-sm text-slate-500">{t("alwaysOn")}</p></div>
              <Switch checked disabled aria-label={t("necessaryCookies")} />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="cookie-analytics">{t("analyticsCookies")}</Label>
              <Switch id="cookie-analytics" checked={cookiePreferences.analytics} disabled={isSaving} onCheckedChange={(checked) => setCookiePreferences((current) => ({ ...current, analytics: checked }))} />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="cookie-marketing">{t("marketingCookies")}</Label>
              <Switch id="cookie-marketing" checked={cookiePreferences.marketing} disabled={isSaving} onCheckedChange={(checked) => setCookiePreferences((current) => ({ ...current, marketing: checked }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCookiesOpen(false)}>{t("close")}</Button>
            <Button disabled={isSaving} onClick={async () => { const saved = await saveSettings({ cookiePreferences }); if (saved) setIsCookiesOpen(false); }}>
              {isSaving ? t("saving") : t("saveCookies")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}