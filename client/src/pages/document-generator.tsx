import { useState, useRef } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { templates } from "@/data/templates";
import { jsPDF } from "jspdf";
import { useAppTranslation } from "@/lib/app-i18n";
import {
  FileText,
  Home,
  FileCheck,
  UserCheck,
  Download,
  Printer,
  FileCog,
} from "lucide-react";

type Template = (typeof templates)[number];
type TemplateFields = Record<string, string>;

export default function DocumentGenerator() {
  const t = useAppTranslation();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null
  );
  const [templateFields, setTemplateFields] = useState<TemplateFields>({});
  const [generatedContent, setGeneratedContent] = useState<string>("");

  const previewRef = useRef<HTMLDivElement>(null); // 👉 Reference to preview section

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId) || null;
    setSelectedTemplate(template);

    if (template) {
      const initialFields: TemplateFields = {};
      template.fields.forEach((field) => {
        initialFields[field.id] = "";
      });
      setTemplateFields(initialFields);
      setGeneratedContent("");
    }
  };

  const handleFieldChange = (fieldId: string, value: string) => {
    setTemplateFields((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const generateDocument = () => {
    if (!selectedTemplate) return;
    let content = selectedTemplate.content;
    Object.entries(templateFields).forEach(([fieldId, value]) => {
      const placeholder = `{{${fieldId}}}`;
      content = content.replace(
        new RegExp(placeholder, "g"),
        value || `[${fieldId}]`
      );
    });
    setGeneratedContent(content);
  };

  const downloadPDF = () => {
    if (!generatedContent || !selectedTemplate) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(selectedTemplate.name.toUpperCase(), 105, 20, { align: "center" });

    doc.setFontSize(12);
    const splitText = doc.splitTextToSize(generatedContent, 180);
    doc.text(splitText, 15, 40);
    doc.save(`${selectedTemplate.id}-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const printPreview = () => {
    if (!previewRef.current || !selectedTemplate) return;
    const content = previewRef.current.innerHTML;
    const printWindow = window.open("", "_blank", "width=800,height=600");
    if (!printWindow) return;
    printWindow.document.open();
    printWindow.document.write(`
      <html>
        <head>
          <title>${t("print")} ${selectedTemplate.name}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { text-align: center; }
            p, div { margin-bottom: 10px; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          ${content}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <DashboardLayout title={t("documents")}>
      <div className="space-y-6">
        <Card className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {t("legalDocumentGenerator")}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("createDocuments")}
          </p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Panel */}
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>{t("templates")}</CardTitle>
                <CardDescription>{t("selectTemplateStart")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Input type="search" placeholder={t("searchTemplates")} className="pl-9" />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </div>

                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => handleTemplateSelect(template.id)}
                      className={`p-3 border dark:border-slate-700 rounded-lg ${
                        selectedTemplate?.id === template.id
                          ? "bg-primary-50 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700"
                          : "bg-slate-50 dark:bg-slate-700/50 cursor-pointer hover:border-primary-300 dark:hover:border-primary-700"
                      }`}
                    >
                      <div className="flex items-start">
                        <div
                          className={`w-10 h-10 rounded-lg ${template.iconBg} flex items-center justify-center`}
                        >
                          {template.id === "rental-agreement" && (
                            <Home className={template.iconColor} />
                          )}
                          {template.id === "affidavit" && (
                            <FileCheck className={template.iconColor} />
                          )}
                          {template.id === "will" && (
                            <FileText className={template.iconColor} />
                          )}
                          {template.id === "power-of-attorney" && (
                            <UserCheck className={template.iconColor} />
                          )}
                          {template.id === "nda" && (
                            <FileText className={template.iconColor} />
                          )}
                        </div>
                        <div className="ml-3">
                          <h5 className="text-sm font-medium text-slate-800 dark:text-white">
                            {template.name}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {template.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>{selectedTemplate ? selectedTemplate.name : t("selectTemplate")}</CardTitle>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" disabled={!selectedTemplate}>
                    <FileCog className="h-4 w-4 mr-2" />
                    {t("saveDraft")}
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={generateDocument}
                    disabled={!selectedTemplate}
                    className="bg-primary-600 hover:bg-primary-700 text-black"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    {t("generateDocument")}
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {selectedTemplate ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedTemplate.fields.map((field) => (
                        <div key={field.id}>
                          <Label htmlFor={field.id}>{field.label}</Label>
                          {field.type === "text" && (
                            <Input
                              id={field.id}
                              placeholder={field.placeholder}
                              value={templateFields[field.id] || ""}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            />
                          )}
                          {field.type === "select" && (
                            <Select
                              onValueChange={(value) => handleFieldChange(field.id, value)}
                              defaultValue={templateFields[field.id] || ""}
                            >
                              <SelectTrigger id={field.id}>
                                <SelectValue placeholder={field.placeholder} />
                              </SelectTrigger>
                              <SelectContent>
                                {field.options?.map((option) => (
                                  <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                          {field.type === "date" && (
                            <Input
                              id={field.id}
                              type="date"
                              value={templateFields[field.id] || ""}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            />
                          )}
                          {field.type === "textarea" && (
                            <Textarea
                              id={field.id}
                              placeholder={field.placeholder}
                              value={templateFields[field.id] || ""}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                              rows={3}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center mt-8">
                      <Button
                        variant="default"
                        size="lg"
                        onClick={generateDocument}
                        disabled={!selectedTemplate}
                        className="bg-primary-600 hover:bg-primary-700 text-black font-medium px-8 py-6 h-auto rounded-lg shadow-md hover:shadow-lg transition-all"
                      >
                        <FileText className="h-5 w-5 mr-2" />
                        {t("generatePDF")}
                      </Button>
                    </div>

                    {/* Preview Section */}
                    {generatedContent && (
                      <div className="mt-6">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                            {t("documentPreview")}
                          </h4>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" onClick={printPreview}>
                              <Printer className="h-4 w-4 mr-1" />
                              {t("print")}
                            </Button>
                            <Button
                              variant="default"
                              size="sm"
                              onClick={downloadPDF}
                              className="bg-primary-600 hover:bg-primary-700"
                            >
                              <Download className="h-4 w-4 mr-1" />
                              {t("download")} PDF
                            </Button>
                          </div>
                        </div>

                        <div
                          ref={previewRef}
                          className="border dark:border-slate-700 rounded-lg p-4 bg-white dark:bg-slate-800 h-96 overflow-y-auto"
                        >
                          <div className="text-center mb-4">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                              {selectedTemplate.name.toUpperCase()}
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              {selectedTemplate.description}
                            </p>
                          </div>

                          <div className="whitespace-pre-line text-sm text-slate-800 dark:text-slate-200">
                            {generatedContent}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                    <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300">
                      {t("selectTemplate")}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {t("selectTemplateStart")}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
