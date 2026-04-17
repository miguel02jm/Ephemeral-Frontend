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
    <div className="group flex items-center gap-2 rounded-none border border-[#E8E8C6]/15 bg-[#252525]/70 px-2.5 py-2 text-[10px] uppercase tracking-widest text-[#E8E8C6]/80">
      <FileText size={12} className="shrink-0 text-[#E8E8C6]/45" />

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
          className="flex-1 border-b border-[#E8E8C6]/30 bg-transparent font-mono text-[10px] tracking-widest text-[#E8E8C6] outline-none"
        />
      ) : (
        <span className="flex-1 truncate font-mono">{source.name}</span>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <span>
            <IconButtonSoft
              icon={MoreHorizontal}
              srText="Options"
              colorClasses="size-6 bg-transparent text-[#E8E8C6]/45 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[#E8E8C6]/10 hover:text-[#E8E8C6]"
            />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="min-w-40 rounded-none border border-[#E8E8C6]/20 bg-[#252525] p-0 text-[#E8E8C6] shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        >
          <DropdownMenuItem
            className="cursor-pointer gap-2 rounded-none px-3 py-2 text-[10px] uppercase tracking-widest text-[#E8E8C6]/80 focus:bg-[#E8E8C6]/10 focus:text-[#E8E8C6]"
            onSelect={() => setEditing(true)}
          >
            <Pencil size={13} />
            {t("source.edit_title")}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer gap-2 rounded-none px-3 py-2 text-[10px] uppercase tracking-widest text-rose-300 focus:bg-rose-500/20 focus:text-rose-200"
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
    <div className="flex w-full max-w-100 flex-col">
      <div className="rounded-none border border-[#E8E8C6]/20 bg-[#252525]/90 shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
        <div className="flex flex-col gap-3 px-4 pb-2 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#E8E8C6]">
            <Brain size={13} />
            <span>{t("source.epher_knowledge")}</span>
          </div>
          <RippleButton
            onClick={onAddSource}
            variant="outline"
            size="sm"
            className="h-12 w-full justify-center gap-2 rounded-none border-2 border-[#E8E8C6]! bg-[#E8E8C6]! px-5 font-heading text-sm font-black uppercase tracking-[0.14em] text-[#252525]! shadow-[0_0_18px_rgba(232,232,198,0.35)] hover:bg-[#f3f3dd]! hover:text-[#252525]! sm:w-auto"
          >
            <Plus size={16} />
            {t("source.add_source")}
          </RippleButton>
        </div>

        <Separator className="bg-[#E8E8C6]/15" />

        <div className="max-h-44 space-y-2 overflow-y-auto px-4 pb-3 pt-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#E8E8C6]/15 hover:[&::-webkit-scrollbar-thumb]:bg-[#E8E8C6]/30 [&::-webkit-scrollbar-thumb]:rounded-none">
          {filteredSources.length === 0 ? (
            <p className="py-2 text-center font-mono text-[10px] uppercase tracking-widest text-[#E8E8C6]/55">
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
            className="w-full max-w-md rounded-none border border-[#E8E8C6]/20 bg-[#252525]/95 text-[#E8E8C6] shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md"
          >
            <DialogPanel className="p-6 flex flex-col gap-4">
              <DialogTitle className="text-3xl font-heading font-black uppercase tracking-widest text-[#E8E8C6]">
                {t("source.delete_shared_title")}
              </DialogTitle>

              <p className="font-mono text-xs uppercase tracking-widest text-[#E8E8C6]/70">
                {t("source.delete_shared_description", {
                  name: sourceToDelete?.name,
                })}
              </p>

              {deleteError && <ErrorMessage message={deleteError} />}

              <div className="mt-2 flex flex-wrap justify-end gap-2">
                <ButtonRippleEffect
                  text={t("source.cancel")}
                  variant="outline"
                  size="sm"
                  className="h-10 w-full rounded-none border border-[#E8E8C6]/35 bg-[#252525]/90 px-3 font-heading text-[10px] font-black uppercase tracking-widest text-[#E8E8C6] hover:bg-[#E8E8C6]/10 hover:text-[#E8E8C6] sm:w-auto"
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
                  className="h-10 w-full rounded-none border border-[#E8E8C6]/35 bg-[#252525]/90 px-3 font-heading text-[10px] font-black uppercase tracking-widest text-[#E8E8C6] hover:bg-[#E8E8C6]/10 hover:text-[#E8E8C6] sm:w-auto"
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
                  className="h-10 w-full rounded-none border border-rose-400/40 bg-rose-500/10 px-3 font-heading text-[10px] font-black uppercase tracking-widest text-rose-300 hover:bg-rose-500/20 hover:text-rose-200 sm:w-auto"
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
