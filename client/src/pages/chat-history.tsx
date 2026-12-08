import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AlertCircle, Clock3, MessageSquare, Pencil, RefreshCw, Trash2 } from "lucide-react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAppTranslation } from "@/lib/app-i18n";
import { useToast } from "@/hooks/use-toast";

type ChatQuery = {
  id: string;
  question: string;
  createdAt: string;
};

export default function ChatHistory() {
  const t = useAppTranslation();
  const [queries, setQueries] = useState<ChatQuery[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [queryToDelete, setQueryToDelete] = useState<ChatQuery | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await fetch("/api/chat/history", {
        credentials: "include",
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`Chat history request failed (${response.status})`);
      setQueries(await response.json() as ChatQuery[]);
    } catch (error) {
      console.error("Failed to load chatbot history", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  const editInChatbot = (question: string) => {
    try {
      window.sessionStorage.setItem("lawmate_chat_draft", question);
      setLocation("/chatbot");
    } catch (error) {
      console.error("Failed to open chatbot query for editing", error);
      toast({ title: t("chatHistoryError"), description: t("chatHistoryEditFailed"), variant: "destructive" });
    }
  };

  const deleteQuery = async () => {
    if (!queryToDelete) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/chat/history/${encodeURIComponent(queryToDelete.id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) throw new Error(`Delete chat query failed (${response.status})`);
      setQueries((current) => current.filter((query) => query.id !== queryToDelete.id));
      toast({ title: t("chatQueryDeleted") });
    } catch (error) {
      console.error("Failed to delete chatbot query", error);
      toast({ title: t("chatHistoryError"), description: t("chatHistoryDeleteFailed"), variant: "destructive" });
    } finally {
      setIsDeleting(false);
      setQueryToDelete(null);
    }
  };

  return (
    <DashboardLayout title={t("chatHistory")}>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t("chatHistoryTitle")}</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-400">{t("chatHistoryDescription")}</p>
          </div>
          <Link href="/chatbot">
            <Button>
              <MessageSquare className="mr-2 h-4 w-4" />
              {t("askAnotherQuestion")}
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <p className="py-12 text-center text-slate-500 dark:text-slate-400" role="status">{t("loadingChatHistory")}</p>
        ) : hasError ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
              <AlertCircle className="h-8 w-8 text-red-500" />
              <p className="text-slate-700 dark:text-slate-300">{t("chatHistoryError")}</p>
              <Button variant="outline" onClick={() => void loadHistory()}>
                <RefreshCw className="mr-2 h-4 w-4" />
                {t("retry")}
              </Button>
            </CardContent>
          </Card>
        ) : queries.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
              <MessageSquare className="h-10 w-10 text-slate-400" />
              <p className="text-slate-600 dark:text-slate-400">{t("noChatHistory")}</p>
              <Link href="/chatbot">
                <Button variant="outline">{t("askAnotherQuestion")}</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {queries.map((query) => (
              <Card key={query.id}>
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="whitespace-pre-wrap text-slate-800 dark:text-slate-100">{query.question}</p>
                    <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                      <Clock3 className="h-4 w-4" />
                      {new Date(query.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button variant="outline" size="sm" onClick={() => editInChatbot(query.question)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      {t("editInChatbot")}
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => setQueryToDelete(query)}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      {t("deleteQuery")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <AlertDialog
        open={queryToDelete !== null}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setQueryToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("confirmDeleteQuery")}</AlertDialogTitle>
            <AlertDialogDescription>{t("confirmDeleteQueryDescription")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>{t("cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={() => void deleteQuery()} disabled={isDeleting}>
              {t("deleteQuery")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}
