import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  CircleHelp,
  FileCheck2,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { evidence, type Evidence, type Expert } from "@/lib/demo/model";
import { useDemoI18n } from "@/lib/demo/localize";
import expert0 from "@/assets/expert-0.webp.asset.json";
import expert1 from "@/assets/expert-1.webp.asset.json";
import expert2 from "@/assets/expert-2.webp.asset.json";
import expert3 from "@/assets/expert-3.webp.asset.json";
import expert4 from "@/assets/expert-4.webp.asset.json";
import expert5 from "@/assets/expert-5.webp.asset.json";

const portraits = [expert0.url, expert1.url, expert2.url, expert3.url, expert4.url, expert5.url];
const statuses = new Set([
  "verified",
  "needs_attention",
  "unconfirmed",
  "pending",
  "accepted",
  "active",
  "review",
  "completed",
  "cancelled",
  "approved",
  "materials",
  "rejected",
]);

export function Logo() {
  const { t } = useDemoI18n();
  return (
    <Link to="/" className="brand-logo" aria-label={t("common.home")}>
      <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5 6h18M5 16h14M5 26h18M5 6v20" stroke="currentColor" strokeWidth="4" />
        <circle cx="25" cy="16" r="3" fill="currentColor" />
      </svg>
      <span>
        Evidence<span className="text-primary">X</span>
      </span>
    </Link>
  );
}

export function DemoLabel({ children }: { children?: ReactNode }) {
  const { t } = useDemoI18n();
  return (
    <span className="demo-label">
      <span className="size-1 rounded-full bg-warning" />
      {children ?? t("common.demoLabel")}
    </span>
  );
}

export function Status({ value }: { value: string }) {
  const { t } = useDemoI18n();
  return (
    <span className={`status ${value}`}>
      {value === "verified" || value === "completed" ? (
        <Check size={11} />
      ) : (
        <span className="size-1 rounded-full bg-current" />
      )}
      {statuses.has(value) ? t(`status.${value}`) : value}
    </span>
  );
}

export function Avatar({
  expert,
  small = false,
  large = false,
}: {
  expert: Expert;
  small?: boolean;
  large?: boolean;
}) {
  const { t } = useDemoI18n();
  return (
    <img
      src={portraits[expert.avatar] ?? expert0.url}
      alt={t("common.expertAvatar", { name: expert.name })}
      className={`avatar ${small ? "avatar-small" : ""} ${large ? "avatar-lg" : ""}`}
    />
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 flex-wrap">
      <div>
        {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-subtitle">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: string | number;
  note?: string;
}) {
  const { t } = useDemoI18n();
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="text-[10px] text-muted-foreground">{note ?? t("common.demoStats")}</div>
    </div>
  );
}

export function EvidenceButton({ item, compact = false }: { item: Evidence; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const { t, evidenceItem } = useDemoI18n();
  const localized = evidenceItem(item);
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setOpen(true)}
        aria-label={compact ? t("common.viewEvidence") : undefined}
      >
        {compact ? (
          <CircleHelp size={13} />
        ) : (
          <>
            {t("common.viewEvidence")} <ArrowRight size={12} />
          </>
        )}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>{localized.title}</DialogTitle>
          <DialogDescription>{t("common.evidenceDetail")}</DialogDescription>
          <Status value={item.status} />
          <div className="space-y-3 text-sm leading-7">
            <p>{localized.description}</p>
            <dl className="grid grid-cols-[90px_1fr] gap-y-3 text-xs">
              <dt className="text-muted-foreground">{t("common.source")}</dt>
              <dd>{localized.source}</dd>
              <dt className="text-muted-foreground">{t("common.updated")}</dt>
              <dd>{localized.updated}</dd>
              <dt className="text-muted-foreground">{t("common.evidenceKind")}</dt>
              <dd>{localized.kind}</dd>
              <dt className="text-muted-foreground">{t("common.originalMaterial")}</dt>
              <dd>{t("common.evidenceSnapshot", { id: item.id })}</dd>
            </dl>
          </div>
          <p className="text-xs text-muted-foreground">{t("common.verifiedNote")}</p>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function EvidenceList({ limit = 5 }: { limit?: number }) {
  const { evidenceItem } = useDemoI18n();
  return (
    <div>
      {evidence.slice(0, limit).map((item) => {
        const localized = evidenceItem(item);
        return (
          <div className="evidence-row" key={item.id}>
            <div>
              <h3>{localized.title}</h3>
              <p>{localized.source}</p>
            </div>
            <div className="flex items-center gap-2">
              <Status value={item.status} />
              <EvidenceButton item={item} compact />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LineChart({ short = false }: { short?: boolean }) {
  const { t } = useDemoI18n();
  return (
    <svg className="chart-svg" viewBox="0 0 650 170" role="img" aria-label={t("common.chartLabel")}>
      {[30, 70, 110, 150].map((y) => (
        <line key={y} x1="0" y1={y} x2="650" y2={y} className="chart-grid" />
      ))}
      <path
        d={
          short
            ? "M0 130 L80 120 L160 140 L240 90 L320 100 L400 65 L480 85 L560 35 L650 25"
            : "M0 140 L65 132 L130 138 L195 110 L260 120 L325 76 L390 90 L455 54 L520 66 L585 26 L650 15"
        }
        className="chart-line"
      />
      <path
        d="M0 150 L65 146 L130 152 L195 133 L260 140 L325 116 L390 125 L455 100 L520 108 L585 76 L650 67"
        className="chart-line-secondary"
      />
    </svg>
  );
}

export function Disclaimer() {
  const { t } = useDemoI18n();
  return (
    <div className="mt-8 border-t border-border pt-5 text-[11px] leading-6 text-muted-foreground">
      <span className="font-medium">{t("common.disclaimerTitle")}</span>
      {t("common.disclaimer")}
    </div>
  );
}

export function ExpertCTA() {
  const { t } = useDemoI18n();
  return (
    <div className="panel">
      <div className="value-icon">
        <Network size={21} />
      </div>
      <h3 className="text-base leading-7">{t("common.expertCtaTitle")}</h3>
      <p className="text-xs text-muted-foreground leading-7 my-4">{t("common.expertCtaText")}</p>
      <Button asChild className="w-full">
        <Link to="/app/experts">
          {t("common.expertCtaButton")} <ArrowRight />
        </Link>
      </Button>
      <p className="text-[10px] text-muted-foreground mt-3">{t("common.expertCtaNote")}</p>
    </div>
  );
}

export function Preview() {
  const { t, evidenceItem } = useDemoI18n();
  return (
    <div className="preview-window">
      <div className="preview-top">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
          <span>EvidenceX / {t("common.aiResearch")}</span>
        </div>
        <DemoLabel />
      </div>
      <div className="preview-body">
        <div className="preview-sidebar">
          <div>
            <Sparkles size={14} />
            {t("nav.newResearch")}
          </div>
          <div>
            <FileCheck2 size={14} />
            {t("nav.myResearch")}
          </div>
          <div>
            <ShieldCheck size={14} />
            {t("nav.proResearch")}
          </div>
          <p className="text-[9px] text-muted-foreground mt-20 px-2">{t("common.aiResearch")}</p>
        </div>
        <div className="preview-report">
          <div className="flex items-center justify-between mb-5">
            <span className="tag">{t("report.normalReport")}</span>
            <Status value="completed" />
          </div>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-md bg-brand text-brand-foreground grid place-items-center text-xl font-bold">
              N<span className="sr-only">Nova Protocol</span>
            </div>
            <div>
              <h3>Nova Protocol</h3>
              <p className="text-[10px] text-muted-foreground mt-1">{t("data.projectMeta")}</p>
            </div>
          </div>
          <p className="preview-project-intro">{t("report.projectIntroShort")}</p>
          <div className="conclusion my-5 py-3 px-4 text-xs">
            <span className="font-semibold">{t("report.oneLineConclusion")}</span>
            <p className="mt-1">{t("report.conclusion")}</p>
          </div>
          {evidence.slice(0, 3).map((item) => (
            <div key={item.id} className="flex justify-between items-center gap-3 text-[11px] py-2">
              <span className="flex gap-2 items-center">
                <FileCheck2 size={12} className="text-muted-foreground" />
                {evidenceItem(item).title}
              </span>
              <Status value={item.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
