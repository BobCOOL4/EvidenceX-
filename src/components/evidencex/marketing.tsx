import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Check,
  Cpu,
  FileCheck2,
  Globe2,
  Layers3,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { commissionSplit, evidence } from "@/lib/demo/model";
import { useDemoI18n } from "@/lib/demo/localize";
import { DemoLabel, EvidenceList, PageHeading, Preview, Status } from "./common";

const valueContent = [
  { icon: Sparkles, title: "AI Research", key: "ai" },
  { icon: FileCheck2, title: "Evidence-based Research", key: "evidence" },
  { icon: Network, title: "Optional Human Expertise", key: "human" },
];
const engineKeys = [
  "project",
  "contract",
  "wallet",
  "flow",
  "token",
  "development",
  "evidence",
  "report",
];

function RevenueGrid() {
  const { t } = useDemoI18n();
  const items = [
    { icon: Zap, key: "subscription" },
    { icon: Network, key: "commission" },
    { icon: Globe2, key: "enterprise" },
    { icon: Layers3, key: "api" },
  ];
  return (
    <div className="grid grid-cols-4 gap-5 max-md:grid-cols-2">
      {items.map((item) => (
        <div key={item.key} className="value-item">
          <item.icon size={22} className="text-primary mb-5" />
          <h3 className="text-sm">{t(`business.revenue.${item.key}`)}</h3>
          <p className="text-[10px]">{t(`business.revenueEn.${item.key}`)}</p>
        </div>
      ))}
    </div>
  );
}

function Expansion() {
  const { t } = useDemoI18n();
  return (
    <div className="mt-14 border-t border-border pt-7">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <h3 className="text-sm">{t("expansion.title")}</h3>
        <span className="text-[10px] text-muted-foreground">{t("expansion.plan")}</span>
      </div>
      <div className="grid grid-cols-4 gap-5 max-md:grid-cols-2">
        {["web3", "ai", "trade", "supply"].map((key, index) => (
          <div key={key}>
            <p className="text-[10px] text-muted-foreground font-mono mb-3">
              PHASE 0{index + 1}
              {index === 0 ? ` · ${t("expansion.first")}` : ""}
            </p>
            <p
              className={`text-xs ${index === 0 ? "text-primary font-semibold" : "text-muted-foreground"}`}
            >
              {t(`expansion.${key}`)}
            </p>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-muted-foreground mt-6">{t("expansion.note")}</p>
    </div>
  );
}

function ModeComparison() {
  const { t } = useDemoI18n();
  return (
    <section className="section container-page">
      <div className="section-top">
        <div>
          <div className="eyebrow">START SIMPLE, GO DEEPER</div>
          <h2>{t("home.compareTitle")}</h2>
        </div>
        <p className="text-xs text-muted-foreground">{t("home.compareDescription")}</p>
      </div>
      <div className="grid grid-cols-2 gap-8 two-col">
        {(["normal", "pro"] as const).map((mode) => (
          <div
            className={`border-t pt-6 ${mode === "normal" ? "border-primary" : "border-border"}`}
            key={mode}
          >
            <div className="flex justify-between gap-3">
              <h3 className="text-lg">{t(`research.${mode}Mode`)}</h3>
              <span className="tag">{t(`home.${mode}Tag`)}</span>
            </div>
            <p className="section-description">{t(`home.${mode}Description`)}</p>
            <ul className="space-y-3 mt-5 text-xs text-muted-foreground">
              {[0, 1, 2].map((index) => (
                <li className="flex gap-2 items-center" key={index}>
                  <Check
                    size={13}
                    className={mode === "normal" ? "text-success" : "text-primary"}
                  />
                  {t(`home.${mode}Point${index}`)}
                </li>
              ))}
            </ul>
            <Button asChild variant="link" className="px-0 mt-5">
              {mode === "normal" ? (
                <Link to="/app/report/$id" params={{ id: "nova" }}>
                  {t("home.viewNormal")} <ArrowRight />
                </Link>
              ) : (
                <Link to="/app/report/$id/pro" params={{ id: "nova" }}>
                  {t("home.viewPro")} <ArrowRight />
                </Link>
              )}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function OptionalExpert() {
  const { t } = useDemoI18n();
  return (
    <section className="section bg-muted border-y border-border">
      <div className="container-page optional-expert">
        <div className="value-icon">
          <Network size={22} />
        </div>
        <div>
          <div className="eyebrow">{t("common.expertCtaButton")}</div>
          <h2>{t("home.expertTitle")}</h2>
          <p className="section-description">{t("home.expertDescription")}</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/experts">
            {t("home.expertButton")} <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export function HomePage() {
  const { t, evidenceItem } = useDemoI18n();
  const [demoSubject, setDemoSubject] = useState("Nova Protocol");
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container-page hero-layout">
          <div className="hero-heading fade-in">
            <div className="eyebrow">
              <span className="size-1.5 rounded-full bg-primary" />
              {t("seo.home.title")}
            </div>
            <h1>
              {t("home.heroTitle")}
              <span>{t("home.heroTitleAccent")}</span>
            </h1>
            <p className="hero-copy">{t("home.heroCopy")}</p>
            <div className="flex gap-3 flex-wrap">
              <Button asChild size="lg">
                <Link to="/app">
                  <Sparkles />
                  {t("common.startAiResearch")} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/product">
                  {t("home.learnProduct")} <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-kicker">
              {["evidence", "simple", "optional"].map((key) => (
                <span className="flex gap-1.5 items-center" key={key}>
                  <Check size={12} />
                  {t(`home.kicker.${key}`)}
                </span>
              ))}
            </div>
          </div>
          <Preview />
        </div>
      </section>

      <section className="section container-page">
        <div className="section-top">
          <div>
            <div className="eyebrow">{t("home.inputEyebrow")}</div>
            <h2>{t("home.inputTitle")}</h2>
            <p className="section-description">{t("home.inputDescription")}</p>
          </div>
        </div>
        <div className="home-input-demo panel">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Sparkles size={18} />
            <span className="text-xs font-semibold">{t("workspace.newResearch")}</span>
          </div>
          <label className="sr-only" htmlFor="home-research-demo">
            {t("workspace.subject")}
          </label>
          <textarea
            id="home-research-demo"
            value={demoSubject}
            onChange={(event) => setDemoSubject(event.target.value)}
            className="research-input"
            placeholder={t("workspace.placeholder")}
          />
          <div className="flex justify-between items-center gap-4 flex-wrap border-t border-border pt-5">
            <div className="flex gap-2 flex-wrap">
              {["project", "token", "wallet"].map((key) => (
                <span className="tag" key={key}>
                  {t(`research.type.${key}`)}
                </span>
              ))}
            </div>
            <Button asChild>
              <Link to="/app">
                {t("home.tryResearch")} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section bg-muted border-y border-border">
        <div className="container-page">
          <div className="section-top">
            <div>
              <div className="eyebrow">{t("home.reportEyebrow")}</div>
              <h2>{t("home.reportTitle")}</h2>
              <p className="section-description">{t("home.reportDescription")}</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/app/report/$id" params={{ id: "nova" }}>
                {t("home.fullReport")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="home-report panel">
            <div className="flex items-center gap-3 mb-5">
              <div className="size-10 rounded-md bg-brand text-brand-foreground grid place-items-center text-xl font-bold">
                N
              </div>
              <div>
                <h3>Nova Protocol</h3>
                <p className="text-xs text-muted-foreground mt-1">{t("data.projectMeta")}</p>
              </div>
            </div>
            <div className="conclusion">
              <span className="text-xs font-semibold text-primary">
                {t("report.oneLineConclusion")}
              </span>
              <p className="text-sm mt-2">{t("report.conclusion")}</p>
            </div>
            <div>
              {[evidence[1], evidence[2], evidence[4]].map(
                (item, index) =>
                  item && (
                    <div className="evidence-row" key={item.id}>
                      <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                      <div className="flex-1">
                        <h3>{evidenceItem(item).title}</h3>
                        <p>{evidenceItem(item).source}</p>
                      </div>
                      <Status value={item.status} />
                    </div>
                  ),
              )}
            </div>
          </div>
        </div>
      </section>

      <ModeComparison />

      <section className="section bg-muted border-y border-border">
        <div className="container-page grid grid-cols-2 gap-10 two-col">
          <div>
            <div className="eyebrow">{t("product.evidenceTitle")}</div>
            <h2>{t("home.evidenceTitle")}</h2>
            <p className="section-description">{t("home.evidenceDescription")}</p>
            <Button asChild variant="link" className="px-0 mt-5">
              <Link to="/product">
                {t("home.evidenceButton")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="panel">
            <EvidenceList limit={3} />
          </div>
        </div>
      </section>

      <section className="section container-page">
        <div className="section-top">
          <div>
            <div className="eyebrow">{t("home.engineEyebrow")}</div>
            <h2>{t("home.engineTitle")}</h2>
            <p className="section-description">{t("home.engineDescription")}</p>
          </div>
        </div>
        <div className="grid grid-cols-4 max-md:grid-cols-2 gap-5">
          {engineKeys.map((key) => (
            <div className="value-item" key={key}>
              <Cpu size={19} className="text-primary mb-4" />
              <h3 className="text-sm">{t(`engine.${key}`)}</h3>
            </div>
          ))}
        </div>
      </section>

      <OptionalExpert />

      <section className="section container-page">
        <div className="section-top">
          <div>
            <div className="eyebrow">{t("seo.business.title")}</div>
            <h2>{t("home.businessTitle")}</h2>
            <p className="section-description">{t("home.businessDescription")}</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/business">
              {t("home.businessButton")} <ArrowRight />
            </Link>
          </Button>
        </div>
        <RevenueGrid />
        <Expansion />
      </section>
      <section className="bg-accent border-t border-border py-12">
        <div className="container-page flex justify-between items-center flex-wrap gap-6">
          <div>
            <h2 className="text-2xl font-semibold">{t("home.ctaTitle")}</h2>
            <p className="text-xs text-muted-foreground mt-3">{t("common.sloganEn")}</p>
          </div>
          <Button asChild size="lg">
            <Link to="/app">
              {t("home.ctaButton")} <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

export function ProductPage() {
  const { t } = useDemoI18n();
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow={t("seo.product.title")}
        title={t("product.title")}
        description={t("product.description")}
        action={
          <Button asChild>
            <Link to="/app">
              {t("product.action")} <ArrowRight />
            </Link>
          </Button>
        }
      />
      <section className="section">
        <div className="eyebrow">01 · {t("research.normalMode")}</div>
        <h2>{t("product.normalTitle")}</h2>
        <p className="section-description">{t("product.normalDescription")}</p>
        <div className="workflow mt-7">
          {["input", "collect", "organize", "report"].map((key, index) => (
            <div className="workflow-item" key={key}>
              <span className="eyebrow">0{index + 1}</span>
              <h3>{t(`product.steps.${key}.title`)}</h3>
              <p>{t(`product.steps.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="grid grid-cols-2 gap-10 two-col items-start">
          <div>
            <div className="eyebrow">02 · {t("report.normalReport")}</div>
            <h2>{t("product.reportTitle")}</h2>
            <p className="section-description">{t("product.reportDescription")}</p>
            <Button asChild variant="link" className="px-0 mt-5">
              <Link to="/app/report/$id" params={{ id: "nova" }}>
                {t("home.fullReport")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="panel">
            <DemoLabel />
            <div className="conclusion">
              <span className="text-xs font-semibold text-primary">
                {t("report.oneLineConclusion")}
              </span>
              <p className="mt-2 text-sm">{t("report.conclusion")}</p>
            </div>
            <EvidenceList limit={3} />
          </div>
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="eyebrow">03 · {t("research.proMode")}</div>
        <h2>{t("product.proTitle")}</h2>
        <p className="section-description">{t("product.proDescription")}</p>
        <div className="grid grid-cols-3 max-md:grid-cols-2 gap-4 mt-6">
          {["fundamentals", "contract", "wallet", "flow", "tokenomics", "development"].map(
            (key) => (
              <div className="panel" key={key}>
                <ShieldCheck size={18} className="text-primary mb-3" />
                <h3 className="text-sm">{t(`product.dimensions.${key}`)}</h3>
                <p className="text-[11px] leading-6 text-muted-foreground mt-2">
                  {t("product.dimensionNote")}
                </p>
              </div>
            ),
          )}
        </div>
      </section>
      <section className="section border-t border-border grid grid-cols-2 gap-10 two-col">
        <div>
          <div className="eyebrow">04 · {t("product.evidenceTitle")}</div>
          <h2>{t("product.evidenceTitle")}</h2>
          <p className="section-description">{t("product.evidenceDescription")}</p>
        </div>
        <EvidenceList />
      </section>
      <section className="section border-t border-border">
        <div className="eyebrow">05 · {t("home.engineEyebrow")}</div>
        <h2>{t("product.engineTitle")}</h2>
        <p className="section-description">{t("product.engineDescription")}</p>
        <div className="grid grid-cols-4 max-md:grid-cols-2 gap-5 mt-7">
          {engineKeys.map((key) => (
            <div className="panel" key={key}>
              <Cpu size={22} className="text-primary mb-5" />
              <h3 className="text-sm">{t(`engine.${key}`)}</h3>
              <p className="text-xs text-muted-foreground mt-3">{t(`engineDetail.${key}`)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="eyebrow">06 · {t("common.expertCtaButton")}</div>
        <h2>{t("product.expertTitle")}</h2>
        <p className="section-description">{t("product.expertDescription")}</p>
        <div className="flex gap-3 mt-7 flex-wrap">
          <Button asChild variant="outline">
            <Link to="/experts">
              {t("product.expertButton")} <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/expert/dashboard">{t("product.expertWorkspace")}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

export function HowItWorksPage() {
  const { t } = useDemoI18n();
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow={t("seo.how.title")}
        title={t("how.title")}
        description={t("how.description")}
        action={
          <Button asChild>
            <Link to="/app">
              {t("common.startAiResearch")} <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="section grid grid-cols-3 gap-6 max-md:grid-cols-1">
        {["normal", "pro", "expert"].map((key, index) => (
          <div className="panel" key={key}>
            <span className="eyebrow">0{index + 1}</span>
            <h2 className="text-xl mt-5">{t(`how.${key}.title`)}</h2>
            <p className="text-sm leading-8 text-muted-foreground mt-4">{t(`how.${key}.text`)}</p>
            {index === 0 && <span className="tag mt-5">{t("research.default")}</span>}
          </div>
        ))}
      </div>
      <div className="panel">
        <h2 className="panel-title">{t("how.trustTitle")}</h2>
        <p className="text-sm leading-8 text-muted-foreground">{t("how.trustText")}</p>
      </div>
    </div>
  );
}

export function ResearchPage() {
  const { t } = useDemoI18n();
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow={t("seo.cases.title")}
        title={t("cases.title")}
        description={t("cases.description")}
        action={<DemoLabel />}
      />
      <div className="grid grid-cols-2 gap-7 mt-10 two-col">
        {(["normal", "pro"] as const).map((mode, index) => (
          <div className="panel" key={mode}>
            <div className="flex justify-between">
              <span className="tag">{t(`research.${mode}Mode`)}</span>
              <DemoLabel />
            </div>
            <h2 className="text-2xl mt-7 mb-3">Nova Protocol</h2>
            <p className="text-xs text-muted-foreground">
              DeFi · Ethereum · {t("common.fictionalProject")}
            </p>
            <p className="text-sm leading-8 mt-6 mb-7">{t(`cases.${mode}Text`)}</p>
            <Button asChild variant={index ? "default" : "outline"}>
              {index ? (
                <Link to="/app/report/$id/pro" params={{ id: "nova" }}>
                  {t("cases.readPro")} <ArrowRight />
                </Link>
              ) : (
                <Link to="/app/report/$id" params={{ id: "nova" }}>
                  {t("cases.readNormal")} <ArrowRight />
                </Link>
              )}
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <h2 className="text-xl mb-4">{t("cases.evidencePreview")}</h2>
        <EvidenceList />
      </div>
      <p className="text-xs text-muted-foreground leading-7 mt-8">{t("cases.note")}</p>
    </div>
  );
}

export function BusinessPage() {
  const { t, money } = useDemoI18n();
  const [amount, setAmount] = useState(100);
  const [percent, setPercent] = useState(20);
  const split = commissionSplit(amount, percent);
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow={t("seo.business.title")}
        title={t("business.title")}
        description={t("business.description")}
      />
      <div className="mt-12 workflow">
        {[0, 1, 2, 3].map((index) => (
          <div className="workflow-item" key={index}>
            <span className="eyebrow">0{index + 1}</span>
            <h3>{t(`business.workflow${index}.title`)}</h3>
            <p>{t(`business.workflow${index}.text`)}</p>
          </div>
        ))}
      </div>
      <div className="section">
        <h2 className="mb-7">{t("business.revenueTitle")}</h2>
        <RevenueGrid />
      </div>
      <div className="grid grid-cols-2 gap-10 two-col border-y border-border py-10">
        <div>
          <div className="eyebrow">{t("business.serviceEyebrow")}</div>
          <h2 className="text-2xl mt-4">{t("business.splitTitle")}</h2>
          <p className="section-description">{t("business.splitDescription")}</p>
          <p className="text-xs text-muted-foreground leading-7 mt-7">{t("business.legalNote")}</p>
        </div>
        <div className="panel">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">{t("business.calculator")}</h3>
            <DemoLabel>{t("business.demoParameters")}</DemoLabel>
          </div>
          <label className="text-xs block mt-6">
            {t("business.amount")}
            <input
              className="block w-full mt-2"
              type="number"
              min="0"
              max="1000000"
              aria-label={t("business.amount")}
              value={amount}
              onChange={(event) => setAmount(Math.max(0, Number(event.target.value)))}
            />
          </label>
          <label className="text-xs block mt-5">
            {t("business.percent")}
            <span className="float-right text-primary font-semibold">{percent}%</span>
            <input
              className="block w-full mt-4"
              type="range"
              min="0"
              max="100"
              aria-label={t("business.percent")}
              value={percent}
              onChange={(event) => setPercent(Number(event.target.value))}
            />
          </label>
          <div className="grid grid-cols-2 gap-5 border-t border-border mt-6 pt-5">
            <div>
              <p className="text-xs text-muted-foreground">{t("business.expertShare")}</p>
              <p className="text-3xl mt-2 font-semibold text-success" data-testid="expert-share">
                {money(split.expert)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t("business.platformShare")}</p>
              <p className="text-3xl mt-2 font-semibold text-primary" data-testid="platform-share">
                {money(split.platform)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Expansion />
      <div className="section">
        <h2>{t("business.moatsTitle")}</h2>
        <div className="grid grid-cols-5 gap-4 max-md:grid-cols-2 mt-7">
          {[0, 1, 2, 3, 4].map((index) => (
            <div className="value-item" key={index}>
              <span className="text-primary text-xs">0{index + 1}</span>
              <h3 className="text-sm mt-4">{t(`business.moat${index}`)}</h3>
            </div>
          ))}
        </div>
        <p className="section-description mt-8">{t("business.moatsNote")}</p>
      </div>
    </div>
  );
}

export function AboutPage() {
  const { t } = useDemoI18n();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow={t("seo.about.title")}
        title={t("about.title")}
        description={t("common.sloganEn")}
      />
      <div className="grid grid-cols-2 gap-12 mt-12 two-col">
        <div>
          <h2 className="text-xl mb-5">{t("about.missionTitle")}</h2>
          <p className="text-base leading-9 text-muted-foreground">{t("about.missionText")}</p>
        </div>
        <div>
          <h2 className="text-xl mb-5">{t("about.visionTitle")}</h2>
          <p className="text-base leading-9 text-muted-foreground">{t("about.visionText")}</p>
        </div>
      </div>
      <div className="section">
        <div className="value-grid">
          {valueContent.map((value) => (
            <div className="value-item" key={value.key}>
              <div className="value-icon">
                <value.icon size={22} />
              </div>
              <h3>{value.title}</h3>
              <p className="font-medium text-foreground mb-2">{t(`values.${value.key}.tagline`)}</p>
              <p>{t(`values.${value.key}.text`)}</p>
            </div>
          ))}
        </div>
        <Expansion />
      </div>
      <div className="border-t border-border py-8 flex justify-between items-center flex-wrap gap-6">
        <div>
          <h2 className="text-xl">{t("about.contactTitle")}</h2>
          <p className="section-description">{t("about.contactDescription")}</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          {t("about.contactButton")} <ArrowRight />
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>{t("about.formTitle")}</DialogTitle>
          <DialogDescription>{t("about.formDescription")}</DialogDescription>
          {sent ? (
            <div className="text-success py-5">{t("about.formSuccess")}</div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
            >
              <input
                className="w-full"
                required
                aria-label={t("about.name")}
                placeholder={t("about.namePlaceholder")}
              />
              <input
                className="w-full"
                required
                type="email"
                aria-label={t("about.email")}
                placeholder={t("about.email")}
              />
              <textarea
                className="w-full"
                required
                aria-label={t("about.cooperation")}
                placeholder={t("about.cooperationPlaceholder")}
              />
              <Button type="submit" className="w-full">
                {t("about.submit")}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function LegalPage({ terms = false }: { terms?: boolean }) {
  const { t } = useDemoI18n();
  return (
    <div className="container-page section">
      <PageHeading
        title={t(terms ? "legal.termsTitle" : "legal.privacyTitle")}
        description={t("legal.description")}
      />
      <div className="max-w-3xl text-sm text-muted-foreground leading-8 mt-8 space-y-5">
        <p>{t("legal.paragraph0")}</p>
        <p>{t("legal.paragraph1")}</p>
        <p>{t("legal.paragraph2")}</p>
        <Button asChild>
          <Link to="/app">{t("legal.back")}</Link>
        </Button>
      </div>
    </div>
  );
}
