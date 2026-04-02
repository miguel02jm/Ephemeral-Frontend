import { useState } from "react";
import {
  Brain,
  FileText,
  MoreHorizontal,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { RippleButton } from "@/components/ui/ripple-button";
import { Separator } from "@/components/ui/separator";
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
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
  onDelete: (sourceId: string) => void;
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
            onSelect={() => onDelete(source.source_id)}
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

  const filteredSources = sources.filter(
    (s) => s.associated_speaker_id === speakerId || s.is_shared,
  );

  const handleDelete = async (sourceId: string) => {
    await deleteSourceMutation.mutateAsync({ sourceId, speakerId });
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
                onDelete={handleDelete}
                onRename={handleRename}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
