import { useState } from "react";
import {
  Brain,
  FileText,
  Globe,
  MoreHorizontal,
  Pencil,
  Trash2,
  Plus,
  Check,
  CircleAlert,
  Loader2,
  Circle,
} from "lucide-react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Separator } from "@/components/ui/separator";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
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
    <div className={`group flex items-center gap-3 rounded-md border px-4 py-4 text-xs uppercase tracking-widest text-foreground/80 ${
      source.processing_status === "FAILED"
        ? "border-rose-400/40 bg-rose-500/10"
        : "border-border bg-surface-page/70"
    }`}>
      {source.source_type === "remote" ? (
        <Globe size={18} className="shrink-0 text-text-secondary" />
      ) : (
        <FileText size={18} className="shrink-0 text-text-secondary" />
      )}

      {editing ? (
        <input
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
          className="flex-1 border-b border-border bg-transparent font-mono text-xs tracking-widest text-foreground outline-none"
        />
      ) : (
        <span className="flex-1 truncate font-mono">{source.name}</span>
      )}

      {source.processing_status === "PENDING" && (
        <span title={t("source.status_pending")}>
          <Circle size={14} className="shrink-0 fill-text-tertiary text-text-tertiary" />
        </span>
      )}

      {source.processing_status === "PROCESSING" && (
        <span title={t("source.status_processing")}>
          <Loader2 size={16} className="shrink-0 animate-spin text-text-secondary" />
        </span>
      )}

      {source.processing_status === "SUCCEEDED" && (
        <Check size={16} className="shrink-0 text-emerald-500" />
      )}

      {source.processing_status === "FAILED" && (
        <span title={t("source.status_error")}>
          <CircleAlert size={16} className="shrink-0 text-rose-400" />
        </span>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <span>
            <IconButtonSoft
              icon={MoreHorizontal}
              srText="Options"
              colorClasses="size-6 bg-transparent text-text-secondary opacity-0 transition-opacity group-hover:opacity-100 hover:bg-surface-quiet hover:text-foreground"
            />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="min-w-40 rounded-md border border-border bg-surface-page p-0 text-foreground shadow-floating"
        >
          <DropdownMenuItem
            className="cursor-pointer gap-2 rounded-md px-3 py-2.5 text-xs uppercase tracking-widest text-foreground/80 focus:bg-surface-quiet focus:text-foreground"
            onSelect={() => setEditing(true)}
          >
            <Pencil size={14} />
            {t("source.edit_title")}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer gap-2 rounded-md px-3 py-2.5 text-xs uppercase tracking-widest text-rose-300 focus:bg-rose-500/20 focus:text-rose-200"
            onSelect={() => onDelete(source)}
          >
            <Trash2 size={14} />
            {t("source.delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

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
  const shouldReduceMotion = useReducedMotion();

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
    <div className="flex w-full flex-1 flex-col">
      <div className="flex flex-1 flex-col rounded-md border border-border bg-surface-page/90 shadow-floating backdrop-blur-md">
        <div className="flex flex-col gap-3 px-4 pb-2 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-foreground">
            <Brain size={13} />
            <span>{t("source.epher_knowledge")}</span>
          </div>
          <RippleEffectButton
            onClick={onAddSource}
            variant="outline"
            size="sm"
            className="h-12 w-full justify-center gap-2 rounded-md border border-border bg-brand-dark px-5 font-body text-sm font-black uppercase tracking-[0.14em] text-surface-page transition-colors hover:bg-brand-dark/90 hover:text-surface-page sm:w-auto"
          >
            <Plus size={16} />
            {t("source.add_source")}
          </RippleEffectButton>
        </div>

        <Separator className="bg-border" />

        <AnimatePresence mode="wait">
          <m.div
            key={speakerId}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex-1 min-h-0 space-y-2.5 overflow-y-auto px-4 pb-4 pt-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-text-secondary [&::-webkit-scrollbar-thumb]:rounded-full"
          >
            {filteredSources.length === 0 ? (
              <p className="py-4 text-center font-mono text-xs uppercase tracking-widest text-text-secondary">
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
          </m.div>
        </AnimatePresence>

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
        <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-md rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating backdrop-blur-md"
          >
            <DialogPanel className="p-6 flex flex-col gap-4">
              <DialogTitle className="text-3xl font-heading font-black uppercase tracking-[0.08em] text-foreground">
                {t("source.delete_shared_title")}
              </DialogTitle>

              <p className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                {t("source.delete_shared_description", {
                  name: sourceToDelete?.name,
                })}
              </p>

              {deleteError && <ErrorMessage message={deleteError} />}

              <div className="mt-2 flex flex-wrap justify-end gap-2">
                <RippleEffectButton
                  text={t("source.cancel")}
                  variant="outline"
                  size="sm"
                  className="h-10 w-full rounded-md border border-border bg-surface-page/90 px-3 font-body text-[10px] font-black uppercase tracking-widest text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange sm:w-auto"
                  onClick={() => {
                    if (deleteScopePending) return;
                    setDeleteError(null);
                    setSourceToDelete(null);
                  }}
                  disabled={Boolean(deleteScopePending)}
                />
                <RippleEffectButton
                  text={
                    deleteScopePending === "speaker"
                      ? t("source.deleting")
                      : t("source.delete_only_this_epher")
                  }
                  variant="outline"
                  size="sm"
                  className="h-10 w-full rounded-md border border-border bg-surface-page/90 px-3 font-body text-[10px] font-black uppercase tracking-widest text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange sm:w-auto"
                  onClick={() => handleSharedDelete("speaker")}
                  disabled={Boolean(deleteScopePending)}
                />
                <RippleEffectButton
                  text={
                    deleteScopePending === "global"
                      ? t("source.deleting")
                      : t("source.delete_for_all_ephers")
                  }
                  variant="destructive"
                  size="sm"
                  className="h-10 w-full rounded-md border border-rose-400/40 bg-rose-500/10 px-3 font-body text-[10px] font-black uppercase tracking-widest text-rose-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200 sm:w-auto"
                  onClick={() => handleSharedDelete("global")}
                  disabled={Boolean(deleteScopePending)}
                />
              </div>
            </DialogPanel>
          </m.div>
        </div>
      </Dialog>
    </div>
  );
}
