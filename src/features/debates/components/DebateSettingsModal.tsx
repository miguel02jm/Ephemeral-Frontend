import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
}

function AnimatedCounter({ value, decimals = 0 }: AnimatedCounterProps) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.1,
  });
  const display = useTransform(spring, (v) => v.toFixed(decimals));

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  return <m.span>{display}</m.span>;
}

interface SettingsRowProps {
  label: string;
  value: number | null;
  defaultValue: number;
  decimals?: number;
  suffix?: string;
}

function SettingsRow({
  label,
  value,
  defaultValue,
  decimals = 0,
  suffix,
}: SettingsRowProps) {
  const isNull = value === null || value === undefined;
  const displayValue = isNull ? defaultValue : value;

  return (
    <div className="flex items-center justify-between border-b border-border py-3 last:border-b-0">
      <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
        {label}
      </span>
      <span
        className={`font-mono text-sm tabular-nums ${isNull ? "text-text-secondary/60" : "text-foreground"}`}
      >
        <AnimatedCounter value={displayValue} decimals={decimals} />
        {suffix && <span className="ml-0.5 text-text-secondary">{suffix}</span>}
      </span>
    </div>
  );
}

interface BalanceRowProps {
  label: string;
  cosine: number | null;
  bm25: number | null;
  defaultCosine: number;
  defaultBm25: number;
}

function BalanceRow({
  label,
  cosine,
  bm25,
  defaultCosine,
  defaultBm25,
}: BalanceRowProps) {
  const isCosineNull = cosine === null || cosine === undefined;
  const isBm25Null = bm25 === null || bm25 === undefined;
  const displayCosine = isCosineNull ? defaultCosine : cosine;
  const displayBm25 = isBm25Null ? defaultBm25 : bm25;

  return (
    <div className="flex items-center justify-between border-b border-border py-3 last:border-b-0">
      <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
        {label}
      </span>
      <div className="flex items-center gap-1.5 font-mono text-sm tabular-nums">
        <span className={isCosineNull ? "text-text-secondary/60" : "text-foreground"}>
          <AnimatedCounter value={displayCosine} decimals={2} />
        </span>
        <span className="text-text-secondary">/</span>
        <span className={isBm25Null ? "text-text-secondary/60" : "text-foreground"}>
          <AnimatedCounter value={displayBm25} decimals={2} />
        </span>
      </div>
    </div>
  );
}

interface DebateSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  debateTitle: string;
  settings:
    | {
        rag_relevance_threshold: number | null;
        rag_hybrid_cosine_weight: number | null;
        rag_hybrid_bm25_weight: number | null;
        rag_rerank_top_k: number | null;
        script_temperature: number | null;
        chunks_per_speaker: number | null;
        target_total_words: number | null;
      }
    | undefined;
}

export default function DebateSettingsModal({
  isOpen,
  onClose,
  debateTitle,
  settings,
}: DebateSettingsModalProps) {
  const { t } = useTranslation();

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
        <m.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-lg rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating backdrop-blur-md"
        >
          <DialogPanel className="flex max-h-[80vh] flex-col gap-4 p-6">
            <DialogTitle className="truncate font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase text-foreground">
              {t("debates.settings_title")}
            </DialogTitle>

            <p className="truncate font-mono text-xs uppercase tracking-widest text-text-secondary">
              {debateTitle}
            </p>

            <div className="flex flex-col gap-0">
              <SettingsRow
                label={t("debates.param_rag_relevance_threshold")}
                value={settings?.rag_relevance_threshold ?? null}
                defaultValue={0.3}
                decimals={2}
              />
              <BalanceRow
                label={t("debates.param_hybrid_balance")}
                cosine={settings?.rag_hybrid_cosine_weight ?? null}
                bm25={settings?.rag_hybrid_bm25_weight ?? null}
                defaultCosine={0.5}
                defaultBm25={0.5}
              />
              <SettingsRow
                label={t("debates.param_rag_rerank_top_k")}
                value={settings?.rag_rerank_top_k ?? null}
                defaultValue={20}
              />
              <SettingsRow
                label={t("debates.param_script_temperature")}
                value={settings?.script_temperature ?? null}
                defaultValue={0.5}
                decimals={2}
              />
              <SettingsRow
                label={t("debates.param_chunks_per_speaker")}
                value={settings?.chunks_per_speaker ?? null}
                defaultValue={8}
              />
              <SettingsRow
                label={t("debates.param_target_words")}
                value={settings?.target_total_words ?? null}
                defaultValue={800}
              />
            </div>
          </DialogPanel>
        </m.div>
      </div>
    </Dialog>
  );
}
