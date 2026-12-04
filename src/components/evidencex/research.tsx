import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  FileCheck2,
  Layers3,
  Loader2,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDemo } from "@/lib/demo/store";
import { evidence } from "@/lib/demo/model";
import { researchTypeValues, useDemoI18n } from "@/lib/demo/localize";
import {
  DemoLabel,
  PageHeading,
  Status,
  EvidenceButton,
  EvidenceList,
  Disclaimer,
  LineChart,
} from "./common";

const stageKeys = ["identify", "collect", "query", "organize", "generate"];
const sectionKeys = [
  "fundamentals",
  "contract",
  "wallet",
  "flow",
  "tokenomics",
  "development",
  "public",
  "cross",
  "questions",
];

export function Workspace({
  historyOnly = false,
  proOnly = false,
  initialSearch = "",
}: {
  historyOnly?: boolean;
  proOnly?: boolean;
  initialSearch?: string;
}) {
  const { state, addResearch } = useDemo();
  const { t, researchType, subject: localizeSubject, formatDate, number } = useDemoI18n();
  const navigate = useNavigate();
  const [subject, setSubject] = useState("");
  const [type, setType] = useState<string>(researchTypeValues[0]);
  const [mode, setMode] = useState<"normal" | "pro">(proOnly ? "pro" : "normal");
  const [progress, setProgress] = useState(-1);
  const [search, setSearch] = useState(initialSearch);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [error, setError] = useState("");
  useEffect(() => setSearch(initialSearch), [initialSearch]);
  useEffect(() => {
    if (progress < 0) return;
    const timer = setTimeout(() => {
      if (progress < 4) {
        setProgress(progress + 1);
        return;
      }
      const id = `r-${Date.now()}`;
      addResearch({
        id,
        subject: subject.trim(),
        type,
        mode,
        created: new Date().toISOString().slice(0, 16).replace("T", " "),
        status: "completed",
      });
      setProgress(-1);
      navigate({ to: mode === "pro" ? "/app/report/$id/pro" : "/app/report/$id", params: { id } });
    }, 650);
    return () => clearTimeout(timer);
  }, [progress]);
  let rows = state.research.filter(
    (record) =>
      record.subject.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || record.type === filter) &&
      (!proOnly || record.mode === "pro"),
  );
  if (sort === "oldest") rows = [...rows].reverse();
  return (
    <div className="fade-in">
      <PageHeading
        eyebrow="YOUR AI RESEARCH WORKSPACE"
        title={t(
          historyOnly
            ? "workspace.historyTitle"
            : proOnly
              ? "workspace.proTitle"
              : "workspace.title",
        )}
        description={t(
          historyOnly
            ? "workspace.historyDescription"
            : proOnly
              ? "workspace.proDescription"
              : "workspace.description",
        )}
        action={<DemoLabel>{t("workspace.demoWorkspace")}</DemoLabel>}
      />
      {!historyOnly && (
        <div className="panel mt-7 workspace-input-panel">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Sparkles size={18} />
            <span className="text-xs font-semibold">{t("workspace.newResearch")}</span>
          </div>
          <textarea
            className="research-input"
            aria-label={t("workspace.subject")}
            placeholder={t("workspace.placeholder")}
            value={subject}
            onChange={(event) => {
              setSubject(event.target.value);
              setError("");
            }}
          />
          <div className="flex gap-2 flex-wrap pb-5 border-b border-border">
            <span className="text-[11px] text-muted-foreground self-center mr-2">
              {t("workspace.try")}
            </span>
            {["Nova Protocol", "Nova · Contract", "Nova · Wallet"].map((example, index) => (
              <Button
                key={example}
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSubject(example);
                  setType(researchTypeValues[index] ?? researchTypeValues[0]);
                }}
              >
                {example} <ArrowUpRight size={12} />
              </Button>
            ))}
          </div>
          <fieldset className="mt-5">
            <legend className="text-xs text-muted-foreground mb-3">
              {t("workspace.researchType")}
            </legend>
            <div className="research-type-grid">
              {researchTypeValues.map((value) => (
                <button
                  type="button"
                  key={value}
                  className={`research-type ${type === value ? "selected" : ""}`}
                  aria-pressed={type === value}
                  onClick={() => setType(value)}
                >
                  {researchType(value)}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mode-selector mt-6">
            <button
              type="button"
              className={`mode-button normal-mode ${mode === "normal" ? "selected" : ""}`}
              onClick={() => setMode("normal")}
              aria-pressed={mode === "normal"}
            >
              <FileCheck2 className="text-primary mt-0.5" />
              <div className="flex-1">
                <h3>
                  {t("research.normalMode")}
                  <span className="text-[9px] text-muted-foreground ml-2">
                    {t("research.default")}
                  </span>
                </h3>
                <p>{t("research.normalDescription")}</p>
              </div>
              <span className={`mode-radio ${mode === "normal" ? "selected" : ""}`}>
                {mode === "normal" && <span />}
              </span>
            </button>
            <button
              type="button"
              className={`mode-button pro-mode ${mode === "pro" ? "selected" : ""}`}
              onClick={() => setMode("pro")}
              aria-pressed={mode === "pro"}
            >
              <Layers3 className="text-primary mt-0.5" />
              <div className="flex-1">
                <h3>
                  {t("research.proMode")}
                  <span className="text-[9px] text-muted-foreground ml-2">
                    {t("research.advanced")}
                  </span>
                </h3>
                <p>{t("research.proDescription")}</p>
              </div>
              <span className={`mode-radio ${mode === "pro" ? "selected" : ""}`}>
                {mode === "pro" && <span />}
              </span>
            </button>
          </div>
          <div className="flex items-center justify-between gap-4 flex-wrap mt-6">
            <p className="text-[10px] text-muted-foreground">{t("workspace.datasetNote")}</p>
            <Button
              onClick={() => {
                if (!subject.trim()) {
                  setError(t("workspace.required"));
                  return;
                }
                setProgress(0);
              }}
              disabled={progress >= 0}
            >
              <Sparkles />
              {t("common.startResearch")} <ArrowRight />
            </Button>
          </div>
          {error && (
            <p role="alert" className="text-xs text-destructive mt-3">
              {error}
            </p>
          )}
        </div>
      )}
      <div className="mt-9">
        <div className="flex justify-between items-center gap-3">
          <h2 className="text-lg font-semibold">
            {t(proOnly ? "workspace.proRecords" : "workspace.recent")}
          </h2>
          <span className="text-[11px] text-muted-foreground">
            {t("workspace.reportCount", { count: number(rows.length) })}
          </span>
        </div>
        <div className="filters">
          <div className="search-field">
            <Search />
            <input
              aria-label={t("workspace.search")}
              placeholder={t("workspace.searchPlaceholder")}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <select
            aria-label={t("workspace.filterType")}
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">{t("common.allTypes")}</option>
            {researchTypeValues.map((value) => (
              <option value={value} key={value}>
                {researchType(value)}
              </option>
            ))}
          </select>
          <select
            aria-label={t("workspace.sort")}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="newest">{t("common.newest")}</option>
            <option value="oldest">{t("common.oldest")}</option>
          </select>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {["subject", "type", "mode", "created", "status", "action"].map((key) => (
                  <th key={key}>{t(`workspace.table.${key}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((record) => (
                <tr key={record.id}>
                  <td>
                    <span className="font-semibold">{localizeSubject(record.subject)}</span>
                    <p className="text-[9px] text-muted-foreground mt-1">
                      {t("common.fictionalProject")}
                    </p>
                  </td>
                  <td>{researchType(record.type)}</td>
                  <td>
                    <span className={record.mode === "pro" ? "tag" : ""}>
                      {t(`research.${record.mode}Mode`)}
                    </span>
                  </td>
                  <td className="text-muted-foreground text-[10px]">
                    {formatDate(record.created)}
                  </td>
                  <td>
                    <Status value={record.status} />
                  </td>
                  <td>
                    <Button asChild variant="ghost" size="sm">
                      <Link
                        to={record.mode === "pro" ? "/app/report/$id/pro" : "/app/report/$id"}
                        params={{ id: record.id }}
                      >
                        {t("common.viewReport")} <ArrowRight />
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <div className="empty-state">{t("workspace.empty")}</div>}
        </div>
      </div>
      <Dialog
        open={progress >= 0}
        onOpenChange={(open) => {
          if (!open) setProgress(-1);
        }}
      >
        <DialogContent>
          <DialogTitle>{t("workspace.progressTitle")}</DialogTitle>
          <DialogDescription>{t("workspace.progressDescription")}</DialogDescription>
          <div className="space-y-5 py-4">
            {stageKeys.map((key, index) => (
              <div
                className={`flex items-center gap-3 text-sm ${index > progress ? "text-muted-foreground" : index === progress ? "text-primary" : "text-success"}`}
                key={key}
              >
                {index < progress ? (
                  <Check size={18} />
                ) : index === progress ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <span className="size-4 rounded-full border border-border" />
                )}
                {t(`workspace.stages.${key}`)}
              </div>
            ))}
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <progress
              aria-label={t("workspace.progressTitle")}
              className="w-full h-1.5 accent-primary"
              max={5}
              value={progress + 1}
            />
          </div>
          <Button variant="outline" onClick={() => setProgress(-1)}>
            {t("common.cancelResearch")}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function Report({ id, pro = false }: { id: string; pro?: boolean }) {
  const { state } = useDemo();
  const { t, subject: localizeSubject, formatDate } = useDemoI18n();
  const record = state.research.find((item) => item.id === id);
  const [deeper, setDeeper] = useState(false);
  const [stage, setStage] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    if (!deeper) return;
    const timer = setTimeout(() => {
      if (stage < 2) setStage(stage + 1);
      else {
        setDeeper(false);
        navigate({ to: "/app/report/$id/pro", params: { id } });
      }
    }, 550);
    return () => clearTimeout(timer);
  }, [deeper, stage]);
  if (!record && id !== "nova")
    return (
      <div className="empty-state">
        {t("report.notFound")}
        <Button asChild variant="link">
          <Link to="/app">{t("legal.back")}</Link>
        </Button>
      </div>
    );
  return (
    <div className="fade-in">
      <div className="flex items-center justify-between gap-3 mb-5">
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/history">← {t("nav.myResearch")}</Link>
        </Button>
        <DemoLabel>{t("report.demoData")}</DemoLabel>
      </div>
      <div className="flex justify-between gap-4 items-start flex-wrap">
        <div className="flex items-center gap-4">
          <div className="size-14 bg-brand text-brand-foreground grid place-items-center font-bold text-3xl rounded-lg">
            N
          </div>
          <div>
            <h1 className="page-title">{localizeSubject(record?.subject ?? "Nova Protocol")}</h1>
            <p className="text-xs text-muted-foreground mt-2">
              {t(pro ? "report.proReport" : "report.normalReport")} · DeFi / Ethereum · Demo
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Status value="completed" />
          {pro && (
            <Button asChild variant="outline" size="sm">
              <Link to="/app/report/$id" params={{ id }}>
                {t("report.normalReport")}
              </Link>
            </Button>
          )}
        </div>
      </div>
      <div className="flex gap-5 flex-wrap text-[10px] text-muted-foreground mt-5">
        <span>
          {t("report.researchTime", { time: formatDate(record?.created ?? "2026-12-04 10:36") })}
        </span>
        <span>{t("report.dataUpdated", { time: formatDate("2026-12-04 10:36") })}</span>
        <span>{t(pro ? "report.proCoverage" : "report.normalCoverage")}</span>
      </div>
      {pro ? (
        <ProReport />
      ) : (
        <div className="report-layout">
          <div>
            <dl className="panel report-basic-info">
              {["category", "network", "website", "time"].map((key) => (
                <div key={key}>
                  <dt>{t(`report.basic.${key}`)}</dt>
                  <dd>
                    {key === "category"
                      ? "DeFi"
                      : key === "network"
                        ? "Ethereum"
                        : key === "website"
                          ? "nova-protocol.example"
                          : formatDate(record?.created ?? "2026-12-04 10:36")}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="panel mt-6">
              <h2 className="panel-title">{t("report.whatIsProject")}</h2>
              <p className="text-sm leading-8 text-muted-foreground">{t("report.projectIntro")}</p>
              {record && record.subject !== "Nova Protocol" && (
                <p className="text-xs text-warning mt-4">
                  {t("report.customSubjectNote", { subject: record.subject })}
                </p>
              )}
              <div className="conclusion">
                <div className="flex gap-2 items-center text-primary text-xs font-semibold">
                  <Sparkles size={15} />
                  {t("report.oneLineConclusion")}
                </div>
                <p className="text-sm mt-3">{t("report.conclusion")}</p>
              </div>
              <h2 className="panel-title mt-8">{t("report.threeConcerns")}</h2>
              {[evidence[1], evidence[2], evidence[4]].map(
                (item, index) => item && <Concern item={item} index={index} key={item.id} />,
              )}
            </div>
            <div className="panel mt-6">
              <h2 className="panel-title">{t("report.evidenceTitle")}</h2>
              <EvidenceList />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6 two-col">
              <Button
                size="lg"
                onClick={() => {
                  setStage(0);
                  setDeeper(true);
                }}
              >
                <Layers3 />
                {t("report.enterPro")} <ArrowRight />
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/app/experts">
                  {t("report.optionalExpert")} <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <aside className="report-aside">
            <div className="panel">
              <h3 className="text-sm mb-4">{t("report.statusGuideTitle")}</h3>
              <p className="text-xs leading-7 text-muted-foreground whitespace-pre-line">
                {t("report.statusGuide")}
              </p>
            </div>
          </aside>
        </div>
      )}
      <Dialog open={deeper} onOpenChange={setDeeper}>
        <DialogContent>
          <DialogTitle>{t("report.proDialogTitle")}</DialogTitle>
          <DialogDescription>{t("report.proDialogDescription")}</DialogDescription>
          <div className="flex gap-3 items-center text-primary py-8">
            <Loader2 className="animate-spin" />
            {t(`report.proStages.${stage}`)}
          </div>
        </DialogContent>
      </Dialog>
      <Disclaimer />
    </div>
  );
}

function Concern({ item, index }: { item: (typeof evidence)[number]; index: number }) {
  const { evidenceItem } = useDemoI18n();
  const localized = evidenceItem(item);
  return (
    <div className="evidence-row items-start">
      <span className="text-xs text-muted-foreground font-mono mt-1">0{index + 1}</span>
      <div className="flex-1">
        <h3>{localized.title}</h3>
        <p className="leading-7 mt-2 text-xs">{localized.description}</p>
        <div className="flex items-center gap-3 mt-3">
          <Status value={item.status} />
          <EvidenceButton item={item} />
        </div>
      </div>
    </div>
  );
}

function Explain({ term }: { term: "tvl" | "proxy" | "concentration" | "unlock" | "development" }) {
  const { t } = useDemoI18n();
  const [open, setOpen] = useState(false);
  const label = t(`report.terms.${term}.term`);
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-6"
        aria-label={t("report.explain", { term: label })}
        title={t("report.explain", { term: label })}
        onClick={() => setOpen(true)}
      >
        <CircleHelp size={13} />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>
            {label} · {t("report.explainTitle")}
          </DialogTitle>
          <DialogDescription>{t("report.explainDescription")}</DialogDescription>
          <div className="space-y-4 text-sm leading-7">
            {["what", "why", "source", "limit"].map((key) => (
              <div key={key}>
                <h3 className="text-xs text-primary mb-1">{t(`report.explainFields.${key}`)}</h3>
                <p>{t(`report.terms.${term}.${key}`)}</p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ProReport() {
  const { t, formatDate } = useDemoI18n();
  return (
    <div className="pro-layout">
      <nav className="pro-toc" aria-label={t("report.proToc")}>
        {sectionKeys.map((key, index) => (
          <a href={`#report-section-${index}`} key={key}>
            {String(index + 1).padStart(2, "0")} {t(`report.sections.${key}`)}
          </a>
        ))}
      </nav>
      <div>
        <section className="panel report-section" id="report-section-0">
          <h2>01 {t("report.sections.fundamentals")}</h2>
          <p className="text-xs leading-7 text-muted-foreground mb-5">
            {t("report.fundamentalsIntro")}
          </p>
          <div className="grid grid-cols-3 max-md:grid-cols-2 gap-4">
            {["tvl", "volume", "fees", "revenue", "type", "chain"].map((key, index) => (
              <div className="border-t border-border pt-4" key={key}>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  {t(`report.metrics.${key}`)}
                  {key === "tvl" && <Explain term="tvl" />}
                </div>
                <p className="text-sm mt-3">
                  {index < 4
                    ? t("report.noVerifiedData")
                    : key === "type"
                      ? t("report.lendingDemo")
                      : "Ethereum / Demo"}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="panel report-section" id="report-section-1">
          <h2>
            02 {t("report.sections.contract")} <Explain term="proxy" />
          </h2>
          <dl className="grid grid-cols-[110px_1fr] gap-y-4 text-xs">
            <dt className="text-muted-foreground">{t("report.contractId")}</dt>
            <dd className="font-mono break-all">
              DEMO_CONTRACT_NOVA_001 ({t("report.notRealAddress")})
            </dd>
            <dt className="text-muted-foreground">{t("report.basic.network")}</dt>
            <dd>Ethereum (Demo)</dd>
            <dt className="text-muted-foreground">{t("report.sourcePublic")}</dt>
            <dd>
              <Status value="verified" />
            </dd>
            <dt className="text-muted-foreground">{t("report.terms.proxy.term")}</dt>
            <dd>{t("report.proxyValue")}</dd>
            <dt className="text-muted-foreground">{t("report.adminPermissions")}</dt>
            <dd>{t("report.adminValue")}</dd>
            <dt className="text-muted-foreground">{t("report.keyFunctions")}</dt>
            <dd className="font-mono">upgradeTo / setParameters / pause</dd>
          </dl>
          <div className="mt-5">
            <EvidenceList limit={2} />
          </div>
        </section>
        <section className="panel report-section" id="report-section-2">
          <h2>
            03 {t("report.sections.wallet")} <Explain term="concentration" />
          </h2>
          <p className="text-xs text-muted-foreground mb-5">{t("report.walletIntro")}</p>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  {["address", "share", "label", "confidence"].map((key) => (
                    <th key={key}>{t(`report.walletTable.${key}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["DEMO_WALLET_A", "18%", "treasury", "notIndependent"],
                  ["DEMO_WALLET_B", "12%", "liquidity", "consistent"],
                  ["DEMO_WALLET_C", "7%", "unknown", "unconfirmed"],
                  ["DEMO_WALLET_D", "5%", "unknown", "unconfirmed"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{t(`report.walletLabels.${row[2]}`)}</td>
                    <td>{t(`report.walletConfidence.${row[3]}`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4">{evidence[2] && <EvidenceButton item={evidence[2]} />}</div>
        </section>
        <section className="panel report-section" id="report-section-3">
          <h2>04 {t("report.sections.flow")}</h2>
          <p className="text-xs text-muted-foreground">{t("report.flowIntro")}</p>
          <div className="flow-diagram">
            {["source", "intermediate", "treasury"].map((key, index) => (
              <div key={key} className="contents">
                {index > 0 && <ArrowRight size={16} className="text-primary shrink-0" />}
                <div className="flow-node">
                  <Wallet size={19} className="text-primary mx-auto mb-3" />
                  <h3>{t(`report.flowNodes.${key}`)}</h3>
                  <p>DEMO_NODE_{index + 1}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] font-mono text-muted-foreground">
            DEMO_TX_001 · {formatDate("2026-12-04 10:00")} · {t("report.transactionUnconfirmed")}
          </p>
        </section>
        <section className="panel report-section" id="report-section-4">
          <h2>
            05 Tokenomics <Explain term="unlock" />
          </h2>
          <div className="grid grid-cols-2 gap-5 two-col">
            <div>
              <p className="text-xs text-muted-foreground mb-3">
                {t("report.totalSupply")}
                <br />
                {t("report.circulatingSupply")}
              </p>
              {[
                ["ecosystem", 40],
                ["team", 20],
                ["community", 25],
                ["treasury", 15],
              ].map(([key, percent]) => (
                <div key={key} className="mt-4">
                  <div className="flex justify-between text-xs mb-2">
                    <span>{t(`report.allocation.${key}`)}</span>
                    <span>{percent}%</span>
                  </div>
                  <progress
                    aria-label={t(`report.allocation.${key}`)}
                    className="h-2 w-full accent-primary"
                    value={Number(percent)}
                    max={100}
                  />
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm mb-4">{t("report.unlockLiquidity")}</h3>
              <p className="text-xs text-muted-foreground leading-8 whitespace-pre-line">
                {t("report.unlockDetails")}
              </p>
              <div className="mt-4">{evidence[3] && <EvidenceButton item={evidence[3]} />}</div>
            </div>
          </div>
        </section>
        <section className="panel report-section" id="report-section-5">
          <h2>
            06 {t("report.sections.development")} <Explain term="development" />
          </h2>
          <p className="text-xs text-muted-foreground">{t("report.repository")}</p>
          <LineChart short />
          <div className="flex justify-between gap-3 flex-wrap text-xs text-muted-foreground">
            <span>{t("report.commits")}</span>
            <span>{t("report.release")}</span>
            <span>{t("report.lastActivity", { date: formatDate("2026-12-03") })}</span>
          </div>
          <p className="text-xs leading-7 text-muted-foreground mt-5">
            {t("report.developmentNote")}
          </p>
        </section>
        <section className="panel report-section" id="report-section-6">
          <h2>07 {t("report.sections.public")}</h2>
          <p className="text-sm leading-8 text-muted-foreground">{t("report.publicInfo")}</p>
        </section>
        <section className="panel report-section" id="report-section-7">
          <h2>08 {t("report.sections.cross")}</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  {["item", "sourceA", "sourceB", "result"].map((key) => (
                    <th key={key}>{t(`report.crossTable.${key}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["sourcePublic", "provided", "bytecode", "verified"],
                  ["admin", "multisig", "pending", "needs_attention"],
                  ["revenue", "missing", "noEvidence", "unconfirmed"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td>{t(`report.crossItems.${row[0]}`)}</td>
                    <td>{t(`report.crossValues.${row[1]}`)}</td>
                    <td>{t(`report.crossValues.${row[2]}`)}</td>
                    <td>
                      <Status value={row[3] ?? "unconfirmed"} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel report-section" id="report-section-8">
          <h2>09 {t("report.sections.questions")}</h2>
          <ul className="text-xs text-muted-foreground leading-8 list-disc pl-4">
            {[0, 1, 2, 3].map((index) => (
              <li key={index}>{t(`report.question${index}`)}</li>
            ))}
          </ul>
        </section>
        <div className="flex gap-3 flex-wrap">
          <Button asChild>
            <Link to="/app/experts">
              {t("report.expertInterpretation")} <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/app/experts">
              {t("report.expertReview")} <ShieldCheck />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
