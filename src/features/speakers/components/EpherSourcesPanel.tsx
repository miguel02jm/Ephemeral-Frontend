import { useState } from "react";
import {
  Brain,
  FileText,
  MoreHorizontal,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { RippleButton } from "@/components/ui/ripple-button";
import { Separator } from "@/components/ui/separator";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import ErrorMessage from "@/components/ErrorMessage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useDeleteSourceMutation,
  useSpeakerSourcesQuery,
  useUpdateSourceMutation,
} from "../api/useSpeakers";
import type { Source } from "../types/Source";

// ── SourceItem ────────────────────────────────────────────────────────────────

interface SourceItemProps {
  source: Source;
  onDelete: (source: Source) => void;
  onRename: (sourceId: string, newName: string) => void;
}

function SourceItem({ source, onDelete, onRename }: SourceItemProps) {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(source.name);

  const commitRename = () => {
    const trimmed = name.trim();
    if (trimmed && trimmed !== source.name) {
      onRename(source.source_id, trimmed);
    } else {
      setName(source.name);
    }
    setEditing(false);
  };

  return (
    <div className="flex items-center gap-2 text-xs text-foreground bg-background/50 rounded px-2 py-1.5 group">
      <FileText size={12} className="flex-shrink-0 text-muted-foreground" />

      {editing ? (
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={commitRename}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitRename();
            if (e.key === "Escape") {
              setName(source.name);
              setEditing(false);
            }
          }}
          className="flex-1 bg-transparent outline-none border-b border-slate-500 text-foreground"
        />
      ) : (
        <span className="truncate flex-1">{source.name}</span>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <span>
            <IconButtonSoft
              icon={MoreHorizontal}
              srText="Options"
              colorClasses="bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground size-6 opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[140px]">
          <DropdownMenuItem
            className="gap-2 cursor-pointer"
            onSelect={() => setEditing(true)}
          >
            <Pencil size={13} />
            {t("source.edit_title")}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="gap-2 cursor-pointer text-destructive focus:text-destructive"
            onSelect={() => onDelete(source)}
          >
            <Trash2 size={13} />
            {t("source.delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

// ── EpherSourcesPanel ─────────────────────────────────────────────────────────

interface EpherSourcesPanelProps {
  speakerId: string;
  onAddSource: () => void;
}

export default function EpherSourcesPanel({
  speakerId,
  onAddSource,
}: EpherSourcesPanelProps) {
  const { t } = useTranslation();
  const { data: sources = [] } = useSpeakerSourcesQuery(speakerId);
  const deleteSourceMutation = useDeleteSourceMutation();
  const updateSourceMutation = useUpdateSourceMutation();
  const [sourceToDelete, setSourceToDelete] = useState<Source | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteScopePending, setDeleteScopePending] = useState<
    "speaker" | "global" | null
  >(null);

  const filteredSources = sources.filter(
    (s) => s.associated_speaker_id === speakerId || s.is_shared,
  );

  const executeDelete = async (
    sourceId: string,
    deleteScope?: "speaker" | "global",
  ) => {
    await deleteSourceMutation.mutateAsync({
      sourceId,
      speakerId,
      deleteScope,
    });
  };

  const handleDeleteRequest = async (source: Source) => {
    setDeleteError(null);

    if (source.is_shared) {
      setSourceToDelete(source);
      return;
    }

    try {
      setDeleteScopePending("global");
      await executeDelete(source.source_id, "global");
    } catch (error: any) {
      setDeleteError(error.message || t("source.delete_error"));
    } finally {
      setDeleteScopePending(null);
    }
  };

  const handleSharedDelete = async (scope: "speaker" | "global") => {
    if (!sourceToDelete) return;

    setDeleteError(null);
    setDeleteScopePending(scope);

    try {
      await executeDelete(sourceToDelete.source_id, scope);
      setSourceToDelete(null);
    } catch (error: any) {
      setDeleteError(error.message || t("source.delete_error"));
    } finally {
      setDeleteScopePending(null);
    }
  };

  const handleRename = async (sourceId: string, newName: string) => {
    await updateSourceMutation.mutateAsync({
      sourceId,
      speakerId,
      data: { name: newName },
    });
  };

  return (
    <div className="w-[400px] flex flex-col">
      <div className="border border-background/60 bg-card/40 backdrop-blur-md relative">
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-border/30" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-border/30" />

        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <div className="flex items-center gap-2 text-base uppercase tracking-widest font-bold text-foreground">
            <Brain size={13} />
            <span>{t("source.epher_knowledge")}</span>
          </div>
          <RippleButton
            onClick={onAddSource}
            variant="outline"
            size="sm"
            className="h-7 gap-1 text-xs text-foreground border border-slate-600 hover:border-slate-400"
          >
            <Plus size={13} />
            {t("source.add_source")}
          </RippleButton>
        </div>

        <Separator />

        <div className="px-4 pt-3 pb-3 flex flex-col gap-1.5 max-h-[160px] overflow-y-auto">
          {filteredSources.length === 0 ? (
            <p className="text-xs text-muted-foreground py-2 text-center">
              {t("source.no_sources_yet")}
            </p>
          ) : (
            filteredSources.map((source) => (
              <SourceItem
                key={source.source_id}
                source={source}
                onDelete={handleDeleteRequest}
                onRename={handleRename}
              />
            ))
          )}
        </div>

        {deleteError && !sourceToDelete && (
          <div className="px-4 pb-3">
            <ErrorMessage message={deleteError} />
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(sourceToDelete)}
        onClose={() => {
          if (deleteScopePending) return;
          setDeleteError(null);
          setSourceToDelete(null);
        }}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-md bg-card rounded shadow"
          >
            <DialogPanel className="p-6 flex flex-col gap-4">
              <DialogTitle className="text-3xl font-heading font-bold uppercase text-foreground">
                {t("source.delete_shared_title")}
              </DialogTitle>

              <p className="text-sm text-muted-foreground">
                {t("source.delete_shared_description", {
                  name: sourceToDelete?.name,
                })}
              </p>

              {deleteError && <ErrorMessage message={deleteError} />}

              <div className="flex justify-end gap-2 mt-2">
                <ButtonRippleEffect
                  text={t("source.cancel")}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (deleteScopePending) return;
                    setDeleteError(null);
                    setSourceToDelete(null);
                  }}
                  disabled={Boolean(deleteScopePending)}
                />
                <ButtonRippleEffect
                  text={
                    deleteScopePending === "speaker"
                      ? t("source.deleting")
                      : t("source.delete_only_this_epher")
                  }
                  variant="outline"
                  size="sm"
                  onClick={() => handleSharedDelete("speaker")}
                  disabled={Boolean(deleteScopePending)}
                />
                <ButtonRippleEffect
                  text={
                    deleteScopePending === "global"
                      ? t("source.deleting")
                      : t("source.delete_for_all_ephers")
                  }
                  variant="destructive"
                  size="sm"
                  onClick={() => handleSharedDelete("global")}
                  disabled={Boolean(deleteScopePending)}
                />
              </div>
            </DialogPanel>
          </motion.div>
        </div>
      </Dialog>
    </div>
  );
}
