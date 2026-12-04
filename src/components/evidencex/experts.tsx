import { useTranslation } from "react-i18next";
import { useDemoI18n } from "@/lib/demo/localize";
import { services } from "@/lib/demo/model";
import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock3, Search, Star, Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDemo } from "@/lib/demo/store";
import { type Expert } from "@/lib/demo/model";
import { Avatar, DemoLabel, PageHeading, Disclaimer } from "./common";
export function ExpertCard({ expert }: { expert: Expert }) {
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
  return (
    <article className="expert-card">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <Avatar expert={expert} />
          <div>
            <h3 className="font-semibold text-base">{expert.name}</h3>
            <p className="text-[10px] text-muted-foreground mt-1">{expert.english}</p>
          </div>
        </div>
        <span className="text-[10px] text-muted-foreground flex items-center gap-1.5">
          {expert.online ? (
            <>
              <span className="online-dot" />
              {t("experts.online")}
            </>
          ) : (
            <>
              <span className="size-1.5 rounded-full bg-border" />
              {t("experts.bookable")}
            </>
          )}
        </span>
      </div>
      <div className="flex gap-2 items-center mt-5">
        <span className="tag">{expertField(expert)}</span>
        <span className="text-[10px] flex gap-1 items-center text-muted-foreground">
          <BadgeCheck size={12} className="text-primary" />
          {t("experts.demoCertification")}
        </span>
      </div>
      <p className="text-xs text-muted-foreground leading-7 mt-3 min-h-14">{expertBio(expert)}</p>
      <div className="flex gap-3 text-[11px] text-muted-foreground mt-3">
        <span className="flex items-center gap-1">
          <Star size={12} className="text-warning" />
          {number(expert.rating)}
        </span>
        <span>
          {t("experts.serviceCount", { count: expert.count, formattedCount: number(expert.count) })}
        </span>
        <span>
          {t("experts.response")} {expertResponse(expert)}
        </span>
      </div>
      <div className="flex justify-between items-center mt-5 pt-4 border-t border-border">
        <div>
          <span className="text-lg font-semibold">{money(expert.price)}</span>
          <span className="text-[10px] text-muted-foreground ml-1">{t("experts.startingAt")}</span>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/app/experts/$id" params={{ id: expert.id }}>
            {t("experts.viewDetails")} <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-3">
        <DemoLabel>{t("experts.demoCredentials")}</DemoLabel>
      </div>
    </article>
  );
}
export function ExpertMarket({ publicPage = false }: { publicPage?: boolean }) {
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
  const [field, setField] = useState("all");
  const [online, setOnline] = useState("all");
  const [service, setService] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("recommended");
  const [rating, setRating] = useState("all");
  const [level, setLevel] = useState("all");
  let filtered = state.experts.filter(
    (e) =>
      (e.name + e.field + e.english + expertField(e))
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (field === "all" || e.field === state.experts.find((item) => item.id === field)?.field) &&
      (online === "all" ||
        (online === "online" && e.online) ||
        (online === "bookable" && !e.online)) &&
      (service === "all" || e.services.includes(services[Number(service)] ?? "")) &&
      (price === "all" || e.price <= 200) &&
      (rating === "all" || e.rating >= 4.9) &&
      (level === "all" || e.review === "approved"),
  );
  filtered = [...filtered].sort((a, b) =>
    sort === "price"
      ? a.price - b.price
      : sort === "rating"
        ? b.rating - a.rating
        : Number(b.online) - Number(a.online) || b.rating - a.rating,
  );
  return (
    <div className={publicPage ? "container-page section fade-in" : "fade-in"}>
      <PageHeading
        eyebrow={t("experts.eyebrow")}
        title={t("experts.marketTitle")}
        description={t("experts.marketDescription")}
        action={<DemoLabel />}
      />
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label={t("experts.searchLabel")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("experts.searchPlaceholder")}
          />
        </div>
        <select
          aria-label={t("experts.field")}
          value={field}
          onChange={(e) => setField(e.target.value)}
        >
          <option value="all">{t("experts.filter.allFields")}</option>
          {state.experts
            .filter((e, index, list) => list.findIndex((item) => item.field === e.field) === index)
            .map((e) => (
              <option key={e.id} value={e.id}>
                {expertField(e)}
              </option>
            ))}
        </select>
        <select
          aria-label={t("experts.availability")}
          value={online}
          onChange={(e) => setOnline(e.target.value)}
        >
          <option value="all">{t("experts.filter.allStatus")}</option>
          <option value="online">{t("experts.filter.online")}</option>
          <option value="bookable">{t("experts.filter.bookable")}</option>
        </select>
        <select
          aria-label={t("experts.serviceType")}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="all">{t("experts.filter.allServices")}</option>
          {services.map((value, i) => (
            <option value={String(i)} key={value}>
              {localizeService(value)}
            </option>
          ))}
        </select>
        <select
          aria-label={t("experts.priceRange")}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="all">{t("experts.anyPrice")}</option>
          <option value="under200">{t("experts.underBudget", { price: money(200) })}</option>
        </select>
        <select
          aria-label={t("experts.rating")}
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="all">{t("experts.allRatings")}</option>
          <option value="high">{t("experts.highRating", { rating: number(4.9) })}</option>
        </select>
        <select
          aria-label={t("experts.certificationLevel")}
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="all">{t("experts.allCertifications")}</option>
          <option value="approved">{t("experts.demoApproved")}</option>
        </select>
      </div>
      <div className="flex justify-between items-center mb-6 text-xs text-muted-foreground">
        <span>
          {t("experts.results", {
            count: filtered.length,
            formattedCount: number(filtered.length),
          })}
        </span>
        <select
          aria-label={t("experts.sortLabel")}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="recommended">{t("experts.recommended")}</option>
          <option value="price">{t("experts.priceAscending")}</option>
          <option value="rating">{t("experts.ratingFirst")}</option>
        </select>
      </div>
      <div className="expert-grid">
        {filtered.map((e) => (
          <ExpertCard expert={e} key={e.id} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          {t("experts.empty")}
          <div className="mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setField("all");
                setOnline("all");
                setService("all");
                setPrice("all");
                setRating("all");
                setLevel("all");
              }}
            >
              {t("experts.clearFilters")}
            </Button>
          </div>
        </div>
      )}
      <Disclaimer />
    </div>
  );
}
export function ExpertDetail({ id }: { id: string }) {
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
  const { state, addOrder } = useDemo();
  const expert = state.experts.find((e) => e.id === id);
  const navigate = useNavigate();
  const [service, setService] = useState("");
  const [requirement, setRequirement] = useState("");
  const [booking, setBooking] = useState(false);
  const [slot, setSlot] = useState("2026-12-05T10:00");
  const [error, setError] = useState("");
  if (!expert)
    return (
      <div className="empty-state">
        {t("experts.notFound")}
        <Button asChild variant="link">
          <Link to="/app/experts">{t("experts.back")}</Link>
        </Button>
      </div>
    );
  const selected = service || expert.services[0] || services[4]!;
  const total = selected === services[5]! ? expert.price * 2 : expert.price;
  function book() {
    if (!expert) return;
    if (!requirement.trim()) {
      setError("experts.requirementError");
      return;
    }
    addOrder({
      id: `EX-${Date.now().toString().slice(-7)}`,
      expertId: expert.id,
      subject: "Nova Protocol",
      service: selected,
      amount: total,
      commission: 20,
      status: "pending",
      created: new Date().toLocaleString("sv-SE").slice(0, 16),
      requirement:
        requirement + (selected === services[1]! ? ` · \u9884\u7ea6\u65f6\u95f4 ${slot}` : ""),
      delivery: "",
      evidence: "",
      opinion: "",
      rating: 0,
      feedback: "",
    });
    setBooking(false);
    navigate({ to: "/app/orders" });
  }
  return (
    <div className="fade-in">
      <Button asChild variant="ghost" className="mb-5">
        <Link to="/app/experts">{t("experts.backArrow")}</Link>
      </Button>
      <div className="panel">
        <div className="flex items-start justify-between gap-5 flex-wrap">
          <div className="flex gap-5 items-center">
            <Avatar expert={expert} large />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="page-title">{expert.name}</h1>
                <DemoLabel>{t("experts.demoProfile")}</DemoLabel>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {expert.english} · {expertTitle(expert)}
              </p>
              <div className="flex items-center gap-4 mt-4 text-xs">
                <span className="tag">
                  <BadgeCheck size={12} />
                  {t("experts.sampleCertification")}
                </span>
                <span className="flex items-center gap-1 text-warning">
                  <Star size={12} />
                  {number(expert.rating)}
                </span>
                <span className="text-muted-foreground">
                  {t("experts.demoServiceCount", {
                    count: expert.count,
                    formattedCount: number(expert.count),
                  })}
                </span>
              </div>
            </div>
          </div>
          <span className="status verified">
            {expert.online ? t("experts.accepting") : t("experts.appointmentsAvailable")}
          </span>
        </div>
      </div>
      <div className="report-layout">
        <div className="space-y-6">
          <div className="panel">
            <h2 className="panel-title">{t("experts.bio")}</h2>
            <p className="text-sm leading-8 text-muted-foreground">{expertBio(expert)}</p>
            <div className="mt-6 grid grid-cols-2 gap-5 text-xs">
              <div>
                <h3 className="font-semibold mb-3">{t("experts.specialties")}</h3>
                <span className="tag">{expertField(expert)}</span>
                <span className="tag ml-2">{t("experts.web3Research")}</span>
              </div>
              <div>
                <h3 className="font-semibold mb-3">{t("experts.serviceStandards")}</h3>
                <p className="text-muted-foreground leading-7">
                  {t("experts.standardsDescription")}
                </p>
              </div>
            </div>
          </div>
          <div className="panel">
            <h2 className="panel-title">{t("experts.services")}</h2>
            {expert.services.map((s, i) => (
              <div className="evidence-row" key={s}>
                <div>
                  <h3>{localizeService(s)}</h3>
                  <p>
                    {i === 0 ? t("experts.interpretDescription") : t("experts.reviewDescription")}
                  </p>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="font-semibold">
                    {money(s === services[5]! ? expert.price * 2 : expert.price)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setService(s);
                      setBooking(true);
                    }}
                  >
                    {t("experts.selectService")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="panel">
            <h2 className="panel-title">{t("experts.workAndReviews")}</h2>
            <p className="text-xs text-muted-foreground mb-5">{t("experts.workDisclaimer")}</p>
            <p className="text-sm font-medium">{t("experts.sampleWorkTitle")}</p>
            <Button asChild variant="link" className="px-0 mt-2">
              <Link to="/app/report/$id/pro" params={{ id: "nova" }}>
                {t("experts.viewSampleWork")} <ArrowRight />
              </Link>
            </Button>
            <div className="border-t border-border mt-4 pt-5">
              <p className="text-warning text-xs">★★★★★</p>
              <p className="text-sm mt-3">{t("experts.sampleReview")}</p>
              <p className="text-[10px] text-muted-foreground mt-3">{t("experts.demoReviewer")}</p>
            </div>
          </div>
        </div>
        <aside>
          <div className="panel">
            <h2 className="panel-title">{t("experts.invite")}</h2>
            <div className="metric-value">
              {money(expert.price)}
              <span className="text-xs font-normal text-muted-foreground">
                {" "}
                {t("experts.startingAt")}
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-7 mb-5">
              {t("experts.researchProject")}
              <br />
              {t("experts.averageResponse")}
              {expertResponse(expert)}
              <br />
              {t("experts.sampleCompletion", { rate: number(98) })}
            </p>
            <Button className="w-full" onClick={() => setBooking(true)}>
              {expert.online ? <MessageSquare /> : <Clock3 />}
              {expert.online ? t("experts.consultNow") : localizeService(services[1]!)}
            </Button>
            <Button
              variant="outline"
              className="w-full mt-3"
              onClick={() => {
                setService(services[1]!);
                setBooking(true);
              }}
            >
              {t("experts.bookService")}
            </Button>
            <p className="text-[10px] text-muted-foreground leading-6 mt-4">
              {t("experts.paymentDisclaimer")}
            </p>
          </div>
        </aside>
      </div>
      <Dialog open={booking} onOpenChange={setBooking}>
        <DialogContent>
          <DialogTitle>{t("experts.bookingTitle", { name: expert.name })}</DialogTitle>
          <DialogDescription>{t("experts.bookingDemo")}</DialogDescription>
          <label className="text-xs">
            {t("experts.services")}
            <select
              className="w-full mt-2"
              value={selected}
              onChange={(e) => setService(e.target.value)}
            >
              {[...new Set([...expert.services, services[1]!])].map((s) => (
                <option key={s} value={s}>
                  {localizeService(s)}
                </option>
              ))}
            </select>
          </label>
          {selected === services[1]! && (
            <label className="text-xs">
              {t("experts.bookingTime")}
              <input
                type="datetime-local"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full mt-2"
              />
            </label>
          )}
          <label className="text-xs">
            {t("experts.requirements")}
            <textarea
              aria-label={t("experts.requirements")}
              className="w-full mt-2 min-h-24"
              placeholder={t("experts.requirementsPlaceholder")}
              value={requirement}
              onChange={(e) => {
                setRequirement(e.target.value);
                setError("");
              }}
            />
          </label>
          <div className="flex justify-between items-center py-3 border-y border-border text-sm">
            <span>{t("experts.serviceAmount")}</span>
            <strong>{money(total)}</strong>
          </div>
          {error && (
            <p role="alert" className="text-xs text-destructive">
              {t(error)}
            </p>
          )}
          <Button onClick={book}>
            <Check />
            {t("experts.confirmBooking")}
          </Button>
        </DialogContent>
      </Dialog>
      <Disclaimer />
    </div>
  );
}
