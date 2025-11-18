import { useTranslation } from "react-i18next";
import { IconCheck, IconX } from "@tabler/icons-react";
import { MoreVertical, Edit2, Trash2 } from "lucide-react";
import { MenuItem, HoveredLink } from "../DropdownMenu";

interface ConversationCardProps {
  id: number;
  title: string;
  isEditing: boolean;
  editTitle: string;
  activeMenu: string | null;
  onEdit: (id: number, title: string) => void;
  onSaveEdit: (id: number) => void;
  onCancelEdit: () => void;
  onDelete: (id: number) => void;
  setEditTitle: (value: string) => void;
  setActiveMenu: (key: string | null) => void;
}

export default function ConversationCard({
  id,
  title,
  isEditing,
  editTitle,
  activeMenu,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  setEditTitle,
  setActiveMenu,
}: ConversationCardProps) {
  const { t } = useTranslation();

  return (
    <div className="bg-bg-secondary rounded p-4 flex items-center justify-between border border-primary/25 cursor-pointer">
      {isEditing ? (
        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="flex-1 bg-bg-primary text-text-primary px-3 py-1.5 rounded border font-primary text-sm"
            autoFocus
          />
          <button
            onClick={() => onSaveEdit(id)}
            className="rounded hover:bg-green-600/20 text-green-500 transition-colors"
            aria-label="Save changes"
          >
            <IconCheck size={20} stroke={2} />
          </button>
          <button
            onClick={onCancelEdit}
            className="rounded hover:bg-red-600/20 text-red-500 transition-colors"
            aria-label="Cancel editing"
          >
            <IconX size={20} stroke={2} />
          </button>
        </div>
      ) : (
        <>
          <span className="text-text-primary font-primary cursor-pointer flex-1 truncate">
            {title}
          </span>
          <MenuItem
            setActive={setActiveMenu}
            active={activeMenu}
            itemKey={`menu-${id}`}
            trigger={
              <button
                className="p-1 hover:bg-gray-700 rounded transition-colors"
                aria-label="More options"
              >
                <MoreVertical className="w-5 h-5 text-text-tertiary" />
              </button>
            }
          >
            <HoveredLink
              onClick={() => onEdit(id, title)}
              className="flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              <span className="font-primary text-sm">{t("edit_title")}</span>
            </HoveredLink>
            <HoveredLink
              onClick={() => onDelete(id)}
              className="flex items-center gap-2 text-red-400 hover:text-red-500"
            >
              <Trash2 className="w-4 h-4" />
              <span className="font-primary text-sm">
                {t("delete_conversation")}
              </span>
            </HoveredLink>
          </MenuItem>
        </>
      )}
    </div>
  );
}
