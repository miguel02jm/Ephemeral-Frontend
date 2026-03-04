import { useState } from "react";
import { DialogTitle } from "@headlessui/react";
import { useTranslation } from "react-i18next";
import { Upload, FileText, Trash2 } from "lucide-react";
import ButtonRippleEffect from "../../../../components/shadcn-studio/button/ButtonRippleEffect";
import type { Speaker } from "../../types/Speaker";

interface EpherKnowledgeFormProps {
  closeModal: () => void;
  speaker: Speaker;
  setView: (view: any) => void;
}

interface Document {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
}

export default function EpherKnowledgeForm({
  closeModal,
  speaker,
  setView,
}: EpherKnowledgeFormProps) {
  const { t } = useTranslation();
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "document-example.pdf",
      size: "2.5 MB",
      uploadedAt: "2025-12-17",
    },
  ]);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

  const handleFileUpload = () => {
    setView({ type: "addSource" });
  };

  const handleDeleteDoc = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id));
    if (selectedDoc?.id === id) setSelectedDoc(null);
  };

  return (
    <div className="flex flex-col min-h-[500px]">
      <DialogTitle className="text-3xl sm:text-4xl font-heading font-bold text-text-primary uppercase mb-4">
        {t("ephers.memory")}
      </DialogTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Sección izquierda - Lista de documentos */}
        <div className="border rounded p-4 flex flex-col gap-3 max-h-[600px]">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-foreground">
              {speaker.name}
            </h3>
            <ButtonRippleEffect
              icon={<Upload size={16} />}
              className="bg-primary"
              onClick={handleFileUpload}
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {documents.length === 0 ? (
              <div className="text-center text-muted-foreground text-sm py-8">
                {t("ephers.no_documents")}
              </div>
            ) : (
              documents.map((doc) => (
                <div
                  key={doc.id}
                  className={`border rounded p-3 cursor-pointer transition-colors hover:bg-accent ${
                    selectedDoc?.id === doc.id ? "bg-accent" : "bg-input"
                  }`}
                  onClick={() => setSelectedDoc(doc)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1 min-w-0">
                      <FileText size={20} className="flex-shrink-0 mt-1" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {doc.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {doc.size} • {doc.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <ButtonRippleEffect
                      icon={<Trash2 size={14} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDoc(doc.id);
                      }}
                      className="bg-destructive flex-shrink-0"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sección derecha - Visualizador */}
        <div className="lg:col-span-2 border rounded p-4 flex items-center justify-center bg-input">
          <div className="text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">
              Section in Development
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
