import { useTranslation } from "react-i18next";
import { useDemoI18n } from "@/lib/demo/localize";
import { services, createInitialState } from "@/lib/demo/model";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  FileCheck2,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useDemo } from "@/lib/demo/store";
import {
  commissionSplit,
  evidence,
  expertEarnings,
  transitionOrder,
  type Order,
  type ReviewStatus,
} from "@/lib/demo/model";
import { Avatar, DemoLabel, PageHeading, Metric, Status, EvidenceList, LineChart } from "./common";
// Canonical persisted opinion values; labels are localized through demoText.
const opinionValues = [
  "\u8865\u5145\u8bf4\u660e",
  "\u540c\u610f AI \u7ed3\u8bba",
  "\u4e0d\u540c\u610f\u89c1",
  "\u9700\u8981\u8fdb\u4e00\u6b65\u6838\u9a8c",
];
const orderFilters = ["all", "pending", "accepted", "active", "review", "completed", "cancelled"];
const filterLabels: Record<string, string> = {
  pending: "orders.status.pending",
  accepted: "orders.status.accepted",
  active: "orders.status.active",
  review: "orders.status.review",
  completed: "orders.status.completed",
  cancelled: "orders.status.cancelled",
};
export function Orders({
  role = "user",
  embedded = false,
}: {
  role?: "user" | "expert" | "admin";
  embedded?: boolean;
}) {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const { state, update } = useDemo();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [delivery, setDelivery] = useState("");
  const [deliveryEdited, setDeliveryEdited] = useState(false);
  const [evidenceEdited, setEvidenceEdited] = useState(false);
  const [newEvidence, setNewEvidence] = useState("");
  const [opinion, setOpinion] = useState(opinionValues[0]!);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const current = state.orders.find((o) => o.id === selected);
  const expert = current ? state.experts.find((e) => e.id === current.expertId) : undefined;
  const rows = state.orders.filter(
    (o) =>
      (role !== "expert" || o.expertId === "e1") &&
      (filter === "all" || o.status === filter) &&
      (o.id + subject(o.subject) + (state.experts.find((e) => e.id === o.expertId)?.name ?? ""))
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  function displayRequirement(value: string) {
    // Legacy appointment metadata is kept canonical in storage, formatted only for display.
    const booking = value.match(
      /^(.*) · \u9884\u7ea6\u65f6\u95f4 (\d{4}-\d{2}-\d{2}T\d{2}:\d{2})$/s,
    );
    if (booking) return booking[1] + t("experts.bookingSuffix", { slot: formatDate(booking[2]!) });
    return demoText(value);
  }
  function change(action: "accept" | "reject" | "start" | "deliver" | "confirm") {
    if (!current) return;
    update((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === current.id ? transitionOrder(o, action) : o)),
    }));
  }
  function submitDelivery() {
    if (!current) return;
    if (!delivery.trim() || !newEvidence.trim()) {
      setError("orders.deliveryError");
      return;
    }
    update((s) => ({
      ...s,
      orders: s.orders.map((o) =>
        o.id === current.id
          ? transitionOrder(
              { ...o, delivery: delivery.trim(), evidence: newEvidence.trim(), opinion },
              "deliver",
            )
          : o,
      ),
    }));
    setError("");
  }
  function review() {
    if (!current) return;
    if (!feedback.trim()) {
      setError("orders.reviewError");
      return;
    }
    update((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === current.id ? { ...o, rating, feedback } : o)),
    }));
    setError("");
  }
  return (
    <div className="fade-in">
      {!embedded && (
        <PageHeading
          eyebrow={
            role === "expert"
              ? t("orders.expertEyebrow")
              : role === "admin"
                ? t("orders.adminEyebrow")
                : t("orders.userEyebrow")
          }
          title={role === "user" ? t("orders.myOrders") : t("orders.manage")}
          description={t("orders.description")}
          action={<DemoLabel>{t("orders.demo")}</DemoLabel>}
        />
      )}
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label={t("orders.searchLabel")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("orders.searchPlaceholder")}
          />
        </div>
        <select
          aria-label={t("orders.status")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {orderFilters.map((f) => (
            <option value={f} key={f}>
              {t(filterLabels[f] ?? "orders.filter.all")}
            </option>
          ))}
        </select>
        <span className="text-xs text-muted-foreground ml-auto">
          {t("orders.recordCount", { count: rows.length, formattedCount: number(rows.length) })}
        </span>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              {[
                t("orders.subjectColumn"),
                t("orders.expertColumn"),
                t("orders.serviceType"),
                t("orders.amount"),
                ...(role === "admin" ? [t("orders.commission")] : []),
                t("orders.status"),
                t("orders.created"),
                t("orders.actions"),
              ].map((label) => (
                <th key={label}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => {
              const e = state.experts.find((e) => e.id === o.expertId);
              return (
                <tr key={o.id}>
                  <td>
                    <p className="font-medium">{subject(o.subject)}</p>
                    <p className="text-[10px] text-muted-foreground font-mono mt-1">{o.id}</p>
                  </td>
                  <td>
                    <span className="flex items-center gap-2">
                      {e && <Avatar expert={e} small />}
                      {e?.name ?? t("experts.sampleName")}
                    </span>
                  </td>
                  <td>{localizeService(o.service)}</td>
                  <td>{money(o.amount)}</td>
                  {role === "admin" && (
                    <td>{money(commissionSplit(o.amount, o.commission).platform)}</td>
                  )}
                  <td>
                    <Status value={o.status} />
                  </td>
                  <td className="text-muted-foreground font-mono text-[10px]">
                    {formatDate(o.created)}
                  </td>
                  <td>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelected(o.id);
                        setDelivery(o.delivery);
                        setDeliveryEdited(false);
                        setNewEvidence(o.evidence);
                        setEvidenceEdited(false);
                        setOpinion(o.opinion || opinionValues[0]!);
                        setRating(o.rating || 5);
                        setFeedback(o.feedback);
                        setError("");
                      }}
                    >
                      {t("orders.viewDetails")} <ArrowRight />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!rows.length && (
          <div className="empty-state">
            {t("orders.empty")}
            {role === "user" && (
              <div className="mt-4">
                <Button asChild variant="outline">
                  <Link to="/app/experts">{t("orders.findExpert")}</Link>
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      <Dialog
        open={Boolean(current)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className={
            role === "expert"
              ? "max-w-5xl max-h-[90vh] overflow-y-auto"
              : "max-w-2xl max-h-[90vh] overflow-y-auto"
          }
        >
          <DialogTitle>{t("orders.dialogTitle", { id: current?.id })}</DialogTitle>
          <DialogDescription>{t("orders.dialogDescription")}</DialogDescription>
          {current && (
            <>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {expert && <Avatar expert={expert} small />}
                  <div>
                    <p className="text-sm font-semibold">
                      {expert?.name} · {localizeService(current.service)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {subject(current.subject)} · {money(current.amount)}
                    </p>
                  </div>
                </div>
                <Status value={current.status} />
              </div>
              <div className="bg-muted p-4 rounded-md">
                <h3 className="text-xs font-semibold mb-2">{t("orders.userRequirements")}</h3>
                <p className="text-xs leading-7 text-muted-foreground">
                  {displayRequirement(current.requirement)}
                </p>
              </div>
              <div className={role === "expert" ? "grid grid-cols-2 gap-5 two-col" : ""}>
                <div>
                  <h3 className="text-xs font-semibold mb-3">{t("orders.originalResearch")}</h3>
                  <p className="text-xs text-muted-foreground leading-7">{t("orders.aiSummary")}</p>
                  <div className="text-[11px] mt-2">
                    <EvidenceList limit={2} />
                  </div>
                  <Button asChild variant="link" className="px-0">
                    <Link to="/app/report/$id" params={{ id: "nova" }}>
                      {t("orders.viewOriginal")} <ArrowRight />
                    </Link>
                  </Button>
                </div>
                {role === "expert" &&
                  (current.status === "accepted" || current.status === "active") && (
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold">{t("orders.independentDelivery")}</h3>
                      <label className="text-xs block">
                        {t("orders.conclusionTag")}
                        <select
                          className="w-full mt-2"
                          value={opinion}
                          onChange={(e) => setOpinion(e.target.value)}
                        >
                          <option value={opinionValues[0]!}>{demoText(opinionValues[0]!)}</option>
                          <option value={opinionValues[1]!}>{demoText(opinionValues[1]!)}</option>
                          <option value={opinionValues[2]!}>{demoText(opinionValues[2]!)}</option>
                          <option value={opinionValues[3]!}>{demoText(opinionValues[3]!)}</option>
                        </select>
                      </label>
                      <label className="text-xs block">
                        {t("orders.professionalComments")}
                        <textarea
                          className="w-full mt-2 min-h-28"
                          aria-label={t("orders.professionalComments")}
                          value={deliveryEdited ? delivery : demoText(delivery)}
                          onChange={(e) => {
                            setDeliveryEdited(true);
                            setDelivery(e.target.value);
                          }}
                          placeholder={t("orders.commentsPlaceholder")}
                        />
                      </label>
                      <label className="text-xs block">
                        {t("orders.independentEvidence")}
                        <textarea
                          className="w-full mt-2 min-h-20"
                          aria-label={t("orders.independentEvidence")}
                          value={evidenceEdited ? newEvidence : demoText(newEvidence)}
                          onChange={(e) => {
                            setEvidenceEdited(true);
                            setNewEvidence(e.target.value);
                          }}
                          placeholder={t("orders.evidencePlaceholder")}
                        />
                      </label>
                      <p className="text-[10px] text-muted-foreground">
                        {t("orders.preservationNote")}
                      </p>
                      <Button className="w-full" onClick={submitDelivery}>
                        <FileCheck2 />
                        {t("orders.submitDelivery")}
                      </Button>
                    </div>
                  )}
              </div>
              {current.delivery && (
                <div className="border border-border p-4 rounded-md">
                  <h3 className="text-xs font-semibold mb-3 text-primary">
                    {t("orders.deliveryTitle", { opinion: demoText(current.opinion) })}
                  </h3>
                  <p className="text-xs leading-7 whitespace-pre-wrap">
                    {demoText(current.delivery)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-3 leading-7 whitespace-pre-wrap">
                    {demoText(current.evidence)}
                  </p>
                </div>
              )}
              <div className="flex gap-3 flex-wrap">
                {role === "expert" && current.status === "pending" && (
                  <>
                    <Button onClick={() => change("accept")}>
                      <Check />
                      {t("orders.accept")}
                    </Button>
                    <Button variant="outline" onClick={() => change("reject")}>
                      {t("orders.reject")}
                    </Button>
                  </>
                )}
                {role === "expert" && current.status === "accepted" && (
                  <Button variant="outline" onClick={() => change("start")}>
                    {t("orders.start")}
                  </Button>
                )}
                {role === "user" && current.status === "pending" && (
                  <Button variant="outline" onClick={() => change("reject")}>
                    {t("orders.cancel")}
                  </Button>
                )}
                {role === "user" && current.status === "review" && (
                  <Button onClick={() => change("confirm")}>
                    <Check />
                    {t("orders.confirmComplete")}
                  </Button>
                )}
              </div>
              {role === "user" && current.status === "completed" && !current.rating && (
                <div className="space-y-3 border-t border-border pt-4">
                  <h3 className="text-xs font-semibold">{t("orders.rate")}</h3>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Button
                        key={n}
                        variant="ghost"
                        size="icon"
                        aria-label={t("orders.stars", { count: n, formattedCount: number(n) })}
                        onClick={() => setRating(n)}
                      >
                        <Star
                          className={
                            n <= rating ? "fill-warning text-warning" : "text-muted-foreground"
                          }
                        />
                      </Button>
                    ))}
                  </div>
                  <textarea
                    aria-label={t("orders.reviewLabel")}
                    className="w-full"
                    placeholder={t("orders.reviewPlaceholder")}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />
                  <Button onClick={review}>{t("orders.submitReview")}</Button>
                </div>
              )}
              {current.rating > 0 && (
                <div className="text-xs border-t border-border pt-4">
                  <p className="text-warning">
                    {"★".repeat(current.rating)} {t("orders.reviewed")}
                  </p>
                  <p className="mt-2 text-muted-foreground">{demoText(current.feedback)}</p>
                </div>
              )}
              {error && (
                <p role="alert" className="text-xs text-destructive">
                  {t(error)}
                </p>
              )}
              <p className="text-[10px] text-muted-foreground">{t("orders.activityNote")}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function ExpertDashboard() {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const [scheduleEdited, setScheduleEdited] = useState(false);
  const { state, update } = useDemo();
  const expert = state.experts.find((e) => e.id === "e1");
  const orders = state.orders.filter((o) => o.expertId === "e1");
  const [saved, setSaved] = useState(false);
  return (
    <div className="fade-in">
      <PageHeading
        eyebrow={t("expertDash.eyebrow")}
        title={t("expertDash.welcome", { name: state.profileName })}
        description={t("expertDash.description")}
        action={<DemoLabel>{t("expertDash.demoRole")}</DemoLabel>}
      />
      <div className="metric-grid">
        <Metric
          label={t("expertDash.todayOrders")}
          value={number(orders.filter((o) => o.created.startsWith("2026-12-04")).length)}
        />
        <Metric
          label={t("expertDash.pendingOrders")}
          value={number(orders.filter((o) => o.status === "pending").length)}
        />
        <Metric
          label={t("expertDash.completedServices")}
          value={number(orders.filter((o) => o.status === "completed").length)}
        />
        <Metric
          label={t("expertDash.totalEarnings")}
          value={money(expertEarnings(state.orders, "e1"))}
        />
      </div>
      <div className="grid grid-cols-[1.4fr_1fr] gap-6 two-col">
        <div className="panel">
          <div className="flex justify-between items-center">
            <h2 className="panel-title mb-0">{t("expertDash.acceptanceStatus")}</h2>
            <div className="flex gap-3 items-center text-xs">
              <span className={expert?.online ? "text-success" : "text-muted-foreground"}>
                {expert?.online ? t("experts.accepting") : t("expertDash.paused")}
              </span>
              <Switch
                aria-label={t("experts.accepting")}
                checked={expert?.online ?? false}
                onCheckedChange={(v) =>
                  update((s) => ({
                    ...s,
                    experts: s.experts.map((e) => (e.id === "e1" ? { ...e, online: v } : e)),
                  }))
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5 mt-7 two-col">
            <label className="text-xs">
              {t("expertDash.dailyLimit")}
              <input
                aria-label={t("expertDash.dailyLimit")}
                type="number"
                min="1"
                max="50"
                className="w-full mt-2"
                value={state.dailyLimit}
                onChange={(e) =>
                  update((s) => ({
                    ...s,
                    dailyLimit: Math.min(50, Math.max(1, Number(e.target.value))),
                  }))
                }
              />
            </label>
            <label className="text-xs">
              {t("expertDash.availableSlots")}
              <input
                aria-label={t("expertDash.availableSlots")}
                className="w-full mt-2"
                value={
                  scheduleEdited
                    ? state.schedule
                    : state.schedule === createInitialState().schedule
                      ? t("services.defaultSchedule")
                      : state.schedule
                }
                onChange={(e) => {
                  setScheduleEdited(true);
                  update((s) => ({ ...s, schedule: e.target.value }));
                }}
              />
            </label>
          </div>
          <Button variant="outline" size="sm" className="mt-5" onClick={() => setSaved(true)}>
            <Check />
            {saved ? t("expertDash.settingsSaved") : t("expertDash.saveSettings")}
          </Button>
        </div>
        <div className="panel">
          <h2 className="panel-title">{t("expertDash.performance")}</h2>
          <div className="flex items-center gap-3">
            <span className="text-4xl font-semibold">{number(expert?.rating ?? 4.9)}</span>
            <span className="text-warning">★★★★★</span>
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-7">
            {t("expertDash.sampleRating", { rate: number(98) })}
            <br />
            {t("experts.averageResponse")}
            {expert ? expertResponse(expert) : ""}
            <br />
            {t("expertDash.deliveryStandards")}
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center mt-9 mb-4">
        <h2 className="text-lg">{t("expertDash.latestOrders")}</h2>
        <Button asChild variant="link">
          <Link to="/expert/orders">
            {t("expertDash.allOrders")} <ArrowRight />
          </Link>
        </Button>
      </div>
      <Orders role="expert" embedded />
    </div>
  );
}
export function ServicesPage() {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const [scheduleEdited, setScheduleEdited] = useState(false);
  const { state, update } = useDemo();
  const expert = state.experts.find((e) => e.id === "e1");
  const [saved, setSaved] = useState(false);
  return (
    <div>
      <PageHeading
        eyebrow={t("services.eyebrow")}
        title={t("services.myServices")}
        description={t("services.description")}
        action={<DemoLabel />}
      />
      <div className="panel mt-8">
        <div className="flex items-center justify-between">
          <h2 className="panel-title mb-0">{t("services.settings")}</h2>
          <Switch
            aria-label={t("services.acceptNew")}
            checked={expert?.online ?? false}
            onCheckedChange={(v) =>
              update((s) => ({
                ...s,
                experts: s.experts.map((e) => (e.id === "e1" ? { ...e, online: v } : e)),
              }))
            }
          />
        </div>
        <div className="grid grid-cols-2 gap-7 mt-6 two-col">
          <label className="text-xs">
            {t("services.startingPrice")}
            <input
              className="w-full mt-2"
              aria-label={t("services.priceLabel")}
              type="number"
              min="1"
              value={expert?.price ?? 180}
              onChange={(ev) => {
                const price = Math.max(1, Number(ev.target.value));
                update((s) => ({
                  ...s,
                  servicePrice: price,
                  experts: s.experts.map((e) => (e.id === "e1" ? { ...e, price } : e)),
                }));
              }}
            />
          </label>
          <label className="text-xs">
            {t("services.slots")}
            <input
              className="w-full mt-2"
              value={
                scheduleEdited
                  ? state.schedule
                  : state.schedule === createInitialState().schedule
                    ? t("services.defaultSchedule")
                    : state.schedule
              }
              onChange={(ev) => {
                setScheduleEdited(true);
                update((s) => ({ ...s, schedule: ev.target.value }));
              }}
            />
          </label>
        </div>
        <h3 className="text-sm mt-8 mb-4">{t("services.availableTypes")}</h3>
        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4">
          {[services[0]!, services[1]!, services[2]!, services[3]!, services[4]!, services[5]!].map(
            (v) => (
              <label
                className="flex gap-3 items-center border border-border rounded-md p-4 text-xs"
                key={v}
              >
                <input
                  type="checkbox"
                  checked={expert?.services.includes(v) ?? false}
                  onChange={(ev) =>
                    update((s) => ({
                      ...s,
                      experts: s.experts.map((e) =>
                        e.id === "e1"
                          ? {
                              ...e,
                              services: ev.target.checked
                                ? [...e.services, v]
                                : e.services.filter((t) => t !== v),
                            }
                          : e,
                      ),
                    }))
                  }
                />
                {localizeService(v)}
              </label>
            ),
          )}
        </div>
        <Button className="mt-7" onClick={() => setSaved(true)}>
          <Check />
          {saved ? t("services.saved") : t("services.save")}
        </Button>
        <p className="text-[10px] text-muted-foreground mt-4">{t("services.syncNote")}</p>
      </div>
    </div>
  );
}
const profileDefaults = {
  name: "Demo \u4f53\u9a8c\u7528\u6237",
  bio: "\u5173\u6ce8\u8bc1\u636e\u9a71\u52a8\u7684 Web3 \u9879\u76ee\u7814\u7a76\u3002",
};
export function ProfilePage({ expert = false }: { expert?: boolean }) {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const { state, update } = useDemo();
  const [nameEdited, setNameEdited] = useState(false);
  const [bioEdited, setBioEdited] = useState(false);
  const [name, setName] = useState(expert ? state.profileName : profileDefaults.name);
  const [bio, setBio] = useState(expert ? state.profileBio : profileDefaults.bio);
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState(expert ? "expert@example.invalid" : "demo@example.invalid");
  useEffect(() => {
    if (expert) {
      setName(state.profileName);
      setBio(state.profileBio);
      return;
    }
    try {
      const raw = localStorage.getItem("evidencex-user-profile");
      if (raw) {
        const value: unknown = JSON.parse(raw);
        if (
          value &&
          typeof value === "object" &&
          "name" in value &&
          typeof value.name === "string" &&
          "bio" in value &&
          typeof value.bio === "string" &&
          "email" in value &&
          typeof value.email === "string"
        ) {
          setName(value.name);
          setNameEdited(value.name !== profileDefaults.name);
          setBio(value.bio);
          setBioEdited(value.bio !== profileDefaults.bio);
          setEmail(value.email);
        }
      }
    } catch {
      /* Keep editable defaults when optional Demo profile storage is unavailable. */
    }
  }, [expert, state.profileName, state.profileBio]);
  return (
    <div>
      <PageHeading
        eyebrow={expert ? t("profile.expertEyebrow") : t("profile.userEyebrow")}
        title={expert ? t("profile.expertTitle") : t("profile.userTitle")}
        description={t("profile.description")}
        action={<DemoLabel />}
      />
      <div className="grid grid-cols-[1.5fr_1fr] gap-6 mt-8 two-col">
        <form
          className="panel space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (expert)
              update((s) => ({
                ...s,
                profileName: name,
                profileBio: bio,
                experts: s.experts.map((v) => (v.id === "e1" ? { ...v, name, bio } : v)),
              }));
            if (!expert) {
              try {
                localStorage.setItem(
                  "evidencex-user-profile",
                  JSON.stringify({ name, bio, email }),
                );
              } catch {
                /* Saving remains available in memory when browser storage is blocked. */
              }
            }
            setSaved(true);
          }}
        >
          <h2 className="panel-title">
            {expert ? t("profile.publicDetails") : t("profile.accountDetails")}
          </h2>
          <label className="text-xs block">
            {expert ? t("profile.publicName") : t("profile.displayName")}
            <input
              className="w-full mt-2"
              required
              value={
                nameEdited ? name : name === profileDefaults.name ? t("profile.demoName") : name
              }
              onChange={(e) => {
                setNameEdited(true);
                setName(e.target.value);
              }}
            />
          </label>
          <label className="text-xs block">
            {expert ? t("experts.bio") : t("profile.bio")}
            <textarea
              className="w-full min-h-32 mt-2"
              value={
                bioEdited
                  ? bio
                  : bio === profileDefaults.bio
                    ? t("profile.demoBio")
                    : expert
                      ? expertBio({ ...state.experts[0]!, bio })
                      : bio
              }
              onChange={(e) => {
                setBioEdited(true);
                setBio(e.target.value);
              }}
            />
          </label>
          <label className="text-xs block">
            {t("profile.email")}
            <input
              className="w-full mt-2"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <Button type="submit">
            <Check />
            {saved ? t("profile.saved") : t("profile.save")}
          </Button>
        </form>
        <div className="panel">
          <h2 className="panel-title">{t("profile.switchRole")}</h2>
          <p className="text-xs text-muted-foreground leading-7 mb-6">
            {t("profile.roleDescription")}
          </p>
          <div className="space-y-3">
            <Button asChild variant="outline" className="w-full">
              <Link to="/app">
                {t("profile.userWorkspace")} <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/expert/dashboard">
                {t("profile.expertWorkspace")} <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/admin">
                {t("profile.adminWorkspace")} <ArrowRight />
              </Link>
            </Button>
          </div>
          {expert && (
            <p className="text-xs text-muted-foreground leading-7 mt-5">
              {t("profile.sampleCertification")}
              <br />
              {t("profile.credentialNote")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export function EarningsPage() {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const { state } = useDemo();
  const completed = state.orders.filter((o) => o.expertId === "e1" && o.status === "completed");
  const pending = state.orders
    .filter((o) => o.expertId === "e1" && o.status === "review")
    .reduce((s, o) => s + commissionSplit(o.amount, o.commission).expert, 0);
  const total = expertEarnings(state.orders, "e1");
  return (
    <div>
      <PageHeading
        eyebrow={t("earnings.eyebrow")}
        title={t("earnings.title")}
        description={t("earnings.description")}
        action={<DemoLabel>{t("earnings.demo")}</DemoLabel>}
      />
      <div className="metric-grid">
        <Metric label={t("earnings.totalRevenue")} value={money(total)} />
        <Metric label={t("earnings.awaitingConfirmation")} value={money(pending)} />
        <Metric label={t("earnings.settled")} value={money(total)} />
        <Metric
          label={t("earnings.platformFee")}
          value={money(
            completed.reduce((s, o) => s + commissionSplit(o.amount, o.commission).platform, 0),
          )}
        />
      </div>
      <div className="panel mb-6">
        <h2 className="panel-title">{t("earnings.trend")}</h2>
        <LineChart />
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t("orders.orderId")}</th>
              <th>{t("orders.services")}</th>
              <th>{t("earnings.orderAmount")}</th>
              <th>{t("orders.commission")}</th>
              <th>{t("earnings.expertShare")}</th>
              <th>{t("earnings.settlementStatus")}</th>
            </tr>
          </thead>
          <tbody>
            {completed.map((o) => (
              <tr key={o.id}>
                <td className="font-mono">{o.id}</td>
                <td>{localizeService(o.service)}</td>
                <td>{money(o.amount)}</td>
                <td>{money(commissionSplit(o.amount, o.commission).platform)}</td>
                <td className="text-success">
                  {money(commissionSplit(o.amount, o.commission).expert)}
                </td>
                <td>
                  <Status value="completed" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!completed.length && <div className="empty-state">{t("earnings.empty")}</div>}
      </div>
      <p className="text-[11px] text-muted-foreground mt-5">{t("earnings.policyNote")}</p>
    </div>
  );
}
export function AdminHome({ analytics = false }: { analytics?: boolean }) {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const { state } = useDemo();
  const [range, setRange] = useState("30d");
  const completed = state.orders.filter((o) => o.status === "completed");
  const revenue = completed.reduce(
    (s, o) => s + commissionSplit(o.amount, o.commission).platform,
    0,
  );
  const multiplier = range === "7d" ? 0.35 : range === "90d" ? 2.6 : 1;
  return (
    <div className="fade-in">
      <PageHeading
        eyebrow={t("admin.eyebrow")}
        title={analytics ? t("admin.analyticsTitle") : t("admin.overviewTitle")}
        description={t("admin.description")}
        action={
          <div className="flex gap-3 items-center">
            <DemoLabel />
            <select
              aria-label={t("admin.rangeLabel")}
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option value="7d">{t("admin.range.7d")}</option>
              <option value="30d">{t("admin.range.30d")}</option>
              <option value="90d">{t("admin.range.90d")}</option>
            </select>
          </div>
        }
      />
      <div className="metric-grid">
        <Metric label={t("admin.registeredUsers")} value={number(Math.round(1286 * multiplier))} />
        <Metric label={t("admin.totalResearch")} value={number(state.research.length)} />
        <Metric label={t("admin.registeredExperts")} value={number(state.experts.length)} />
        <Metric label={t("admin.serviceRevenue")} value={money(revenue)} />
      </div>
      <div className="grid grid-cols-2 gap-6 two-col">
        <div className="panel">
          <h2 className="panel-title">
            {t("admin.growthTitle", { range: t(`admin.range.${range}`) })}
          </h2>
          <LineChart short={range === "7d"} />
          <div className="flex gap-5 text-[10px] text-muted-foreground mt-5">
            <span className="flex gap-2 items-center">
              <span className="size-2 bg-primary rounded-full" />
              {t("admin.researchTasks")}
            </span>
            <span className="flex gap-2 items-center">
              <span className="size-2 bg-success rounded-full" />
              {t("admin.activeUsers")}
            </span>
            <span className="ml-auto">{t("admin.simulatedTrend")}</span>
          </div>
        </div>
        <div className="panel">
          <h2 className="panel-title">{t("admin.orderGrowth")}</h2>
          <div className="bar-chart">
            {[35, 48, 39, 62, 56, 78, 91, 85, 112, 126].map((n, i) => (
              <div className="bar-column" key={i}>
                <svg
                  width="36"
                  height="140"
                  viewBox="0 0 36 140"
                  aria-label={t("admin.demoWeek", { week: number(i + 1) })}
                >
                  <rect
                    x="0"
                    y={140 - n * (range === "7d" ? 0.75 : 1)}
                    width="36"
                    height={n * (range === "7d" ? 0.75 : 1)}
                    rx="3"
                    fill="var(--primary)"
                    opacity={i % 2 ? 0.55 : 0.9}
                  />
                </svg>
                <span>{t("admin.week", { week: number(i + 1) })}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="metric-grid">
        <Metric
          label={t("admin.proUsage")}
          value={number(state.research.filter((r) => r.mode === "pro").length)}
        />
        <Metric
          label={t("admin.completionRate")}
          value={t("admin.percentage", {
            value: number(Math.round((completed.length / Math.max(1, state.orders.length)) * 100)),
          })}
        />
        <Metric
          label={t("admin.pendingExperts")}
          value={number(state.experts.filter((e) => e.review === "pending").length)}
        />
        <Metric label={t("admin.completedOrders")} value={number(completed.length)} />
      </div>
      {analytics ? (
        <div className="panel">
          <h2 className="panel-title">{t("admin.conversionMetrics")}</h2>
          <div className="grid grid-cols-3 max-md:grid-cols-2 gap-6">
            {[
              [
                t("admin.normalUsage"),
                number(state.research.filter((r) => r.mode === "normal").length),
              ],
              [
                t("admin.proShare"),
                t("admin.percentage", {
                  value: number(
                    Math.round(
                      (state.research.filter((r) => r.mode === "pro").length /
                        Math.max(1, state.research.length)) *
                        100,
                    ),
                  ),
                }),
              ],
              [t("admin.expertConversion"), t("admin.noVerifiedData")],
              [t("admin.repeatPurchase"), t("admin.noVerifiedData")],
              [t("admin.userActivity"), t("admin.demoTrend")],
              [t("admin.commissionRevenue"), money(revenue)],
            ].map(([k, v]) => (
              <div className="border-t border-border pt-4" key={k}>
                <p className="text-xs text-muted-foreground">{k}</p>
                <p className="text-lg mt-3">{v}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg">{t("admin.recentOrders")}</h2>
            <Button asChild variant="link">
              <Link to="/admin/orders">
                {t("orders.viewAll")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <Orders role="admin" embedded />
        </>
      )}
      <p className="text-[10px] text-muted-foreground mt-6">{t("admin.dataNote")}</p>
    </div>
  );
}
export function AdminExperts() {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const { state, update } = useDemo();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const expert = state.experts.find((e) => e.id === selected);
  const rows = state.experts.filter(
    (e) =>
      (filter === "all" || e.review === filter) &&
      (e.name + e.field + expertField(e)).toLowerCase().includes(search.toLowerCase()),
  );
  function review(status: ReviewStatus) {
    update((s) => ({
      ...s,
      experts: s.experts.map((e) => (e.id === selected ? { ...e, review: status } : e)),
    }));
    setSelected(null);
  }
  return (
    <div>
      <PageHeading
        eyebrow={t("admin.experts.eyebrow")}
        title={t("admin.experts.title")}
        description={t("admin.experts.description")}
        action={<DemoLabel />}
      />
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label={t("admin.experts.searchLabel")}
            placeholder={t("admin.experts.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          aria-label={t("admin.experts.status")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">{t("admin.experts.allStatuses")}</option>
          <option value="pending">{t("admin.experts.pending")}</option>
          <option value="approved">{t("admin.experts.approved")}</option>
          <option value="materials">{t("admin.experts.materialsNeeded")}</option>
          <option value="rejected">{t("admin.experts.rejected")}</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t("admin.experts.applicant")}</th>
              <th>{t("admin.experts.field")}</th>
              <th>{t("experts.certificationLevel")}</th>
              <th>{t("admin.experts.appliedAt")}</th>
              <th>{t("admin.experts.status")}</th>
              <th>{t("orders.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id}>
                <td>
                  <span className="flex items-center gap-3">
                    <Avatar expert={e} small />
                    {e.name}
                  </span>
                </td>
                <td>{expertField(e)}</td>
                <td>{t("experts.sampleCertification")}</td>
                <td>{formatDate("2026-12-03")}</td>
                <td>
                  {e.review === "pending" ? (
                    <span className="status pending">{t("admin.experts.pending")}</span>
                  ) : (
                    <Status value={e.review} />
                  )}
                </td>
                <td>
                  <Button variant="ghost" size="sm" onClick={() => setSelected(e.id)}>
                    {t("admin.experts.viewProfile")} <ArrowRight />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="empty-state">{t("admin.experts.empty")}</div>}
      </div>
      <Dialog
        open={Boolean(expert)}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>
            {t("admin.experts.dialogTitle")} {expert?.name}
          </DialogTitle>
          <DialogDescription>{t("admin.experts.demoNote")}</DialogDescription>
          {expert && (
            <>
              <div className="flex gap-3 items-center">
                <Avatar expert={expert} />
                <div>
                  <p className="font-semibold">{expertTitle(expert)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("admin.experts.fieldLabel")}
                    {expertField(expert)}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-8 text-muted-foreground">{expertBio(expert)}</p>
              <div className="bg-muted p-4 text-xs leading-7 rounded-md">
                {t("admin.experts.materials")}
                <br />
                {t("admin.experts.publicWork")}
              </div>
              <Button asChild variant="outline">
                <Link to="/app/experts/$id" params={{ id: expert.id }}>
                  {t("admin.experts.fullProfile")}
                </Link>
              </Button>
              <div className="flex gap-2 flex-wrap">
                <Button onClick={() => review("approved")}>
                  <Check />
                  {t("admin.experts.approved")}
                </Button>
                <Button variant="outline" onClick={() => review("materials")}>
                  {t("admin.experts.requestMaterials")}
                </Button>
                <Button variant="destructive" onClick={() => review("rejected")}>
                  {t("admin.experts.reject")}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function AdminResearch() {
  const { t } = useTranslation();
  const {
    expertField,
    expertTitle,
    expertBio,
    expertResponse,
    service: localizeService,
    subject,
    demoText,
    formatDate,
    money,
    number,
  } = useDemoI18n();
  const { state } = useDemo();
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("all");
  const rows = state.research.filter(
    (r) =>
      subject(r.subject).toLowerCase().includes(search.toLowerCase()) &&
      (mode === "all" || r.mode === mode),
  );
  return (
    <div>
      <PageHeading
        eyebrow={t("admin.research.eyebrow")}
        title={t("admin.research.title")}
        description={t("admin.research.description")}
        action={<DemoLabel />}
      />
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label={t("admin.research.searchLabel")}
            placeholder={t("admin.research.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          aria-label={t("admin.research.modeFilter")}
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="all">{t("admin.research.allModes")}</option>
          <option value="normal">{t("admin.research.normal")}</option>
          <option value="pro">{t("admin.research.pro")}</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              {[
                t("admin.research.subjectColumn"),
                t("admin.research.mode"),
                t("orders.created"),
                t("admin.research.executionStatus"),
                t("admin.research.dataRetrieval"),
                t("admin.research.reportStatus"),
                t("orders.actions"),
              ].map((label) => (
                <th key={label}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>
                  <p>{subject(r.subject)}</p>
                  <p className="font-mono text-[10px] text-muted-foreground mt-1">{r.id}</p>
                </td>
                <td>{r.mode === "pro" ? t("admin.research.pro") : t("admin.research.normal")}</td>
                <td>{formatDate(r.created)}</td>
                <td>
                  <Status value="completed" />
                </td>
                <td>{t("admin.research.simulatedData")}</td>
                <td>{t("admin.research.generated")}</td>
                <td>
                  <Button asChild variant="ghost" size="sm">
                    {r.mode === "pro" ? (
                      <Link to="/app/report/$id/pro" params={{ id: r.id }}>
                        {t("admin.research.viewReport")} <ArrowRight />
                      </Link>
                    ) : (
                      <Link to="/app/report/$id" params={{ id: r.id }}>
                        {t("admin.research.viewReport")} <ArrowRight />
                      </Link>
                    )}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="empty-state">{t("admin.research.empty")}</div>}
      </div>
    </div>
  );
}
