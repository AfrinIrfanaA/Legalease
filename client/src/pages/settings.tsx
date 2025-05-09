import { useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Bell, Lock, User, Shield, Eye, EyeOff, BellOff, Languages } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/context/AuthContext";

export default function Settings() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [notifications, setNotifications] = useState({
    newFeatures: true,
    caseUpdates: true,
    marketingEmails: false,
    documentSharing: true,
  });

  const [language, setLanguage] = useState("english");
  const [fontSize, setFontSize] = useState("medium");

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const saveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="account">
              <User className="h-4 w-4 mr-2" />
              Account
            </TabsTrigger>
            <TabsTrigger value="preferences">
              <Eye className="h-4 w-4 mr-2" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
          </TabsList>

          {/* Account Settings */}
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>
                  Manage your personal information and account settings.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <div className="mt-1 p-3 border rounded-md bg-slate-50 dark:bg-slate-800">
                        {user?.name || "User"}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="id-type">ID Type</Label>
                      <div className="mt-1 p-3 border rounded-md bg-slate-50 dark:bg-slate-800">
                        {user?.idType === "aadhar" ? "Aadhar Card" : "Voter ID"}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="id">ID Number</Label>
                      <div className="flex items-center mt-1">
                        <div className="p-3 border rounded-md bg-slate-50 dark:bg-slate-800 flex-1">
                          {isPasswordVisible ? user?.id || "XXXX-XXXX-XXXX" : "XXXX-XXXX-XXXX"}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="ml-2"
                          onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        >
                          {isPasswordVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="security">Security Level</Label>
                      <div className="flex items-center mt-1 p-3 border rounded-md bg-slate-50 dark:bg-slate-800">
                        <Shield className="h-5 w-5 mr-2 text-green-500" />
                        <span>Standard Protection</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-md font-medium mb-4">Security Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Two-factor Authentication</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <Button variant="outline">
                        <Lock className="h-4 w-4 mr-2" />
                        Enable
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Login History</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          View your recent login activity
                        </p>
                      </div>
                      <Button variant="outline">View</Button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={saveSettings}>Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences */}
          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
                <CardDescription>
                  Customize your app experience and appearance settings.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Dark Mode</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Toggle between light and dark themes
                      </p>
                    </div>
                    <Switch 
                      checked={theme === "dark"} 
                      onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Language</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Choose your preferred language
                      </p>
                    </div>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="marathi">Marathi</SelectItem>
                        <SelectItem value="tamil">Tamil</SelectItem>
                        <SelectItem value="telugu">Telugu</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Font Size</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Adjust text size for better readability
                      </p>
                    </div>
                    <Select value={fontSize} onValueChange={setFontSize}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-md font-medium mb-4">Privacy Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Data Analytics</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Allow us to collect anonymous usage data to improve the app
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Cookies Policy</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Manage how we use cookies to enhance your experience
                        </p>
                      </div>
                      <Button variant="outline">Manage</Button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={saveSettings}>Save Preferences</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                  Control what notifications you receive and how they are delivered.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">New Features & Updates</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Get notified about new app features and improvements
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.newFeatures} 
                      onCheckedChange={() => toggleNotification("newFeatures")} 
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Case Updates</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Receive notifications when there are updates to your legal cases
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.caseUpdates} 
                      onCheckedChange={() => toggleNotification("caseUpdates")} 
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Marketing Emails</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Receive promotional offers and marketing communications
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.marketingEmails} 
                      onCheckedChange={() => toggleNotification("marketingEmails")} 
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Document Sharing</Label>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Get notified when documents are shared with you
                      </p>
                    </div>
                    <Switch 
                      checked={notifications.documentSharing} 
                      onCheckedChange={() => toggleNotification("documentSharing")} 
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-md font-medium mb-4">Notification Delivery</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Email Notifications</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Receive notifications via email
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Push Notifications</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Receive notifications on your device
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">SMS Notifications</Label>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Receive text message alerts for important updates
                        </p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={saveSettings}>Save Notification Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}