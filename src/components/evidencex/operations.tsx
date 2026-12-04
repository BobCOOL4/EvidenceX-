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
const orderFilters = [
  "全部状态",
  "pending",
  "accepted",
  "active",
  "review",
  "completed",
  "cancelled",
];
const filterLabels: Record<string, string> = {
  pending: "待接单",
  accepted: "已接单",
  active: "服务进行中",
  review: "待用户确认",
  completed: "已完成",
  cancelled: "已取消",
};
export function Orders({
  role = "user",
  embedded = false,
}: {
  role?: "user" | "expert" | "admin";
  embedded?: boolean;
}) {
  const { state, update } = useDemo();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("全部状态");
  const [selected, setSelected] = useState<string | null>(null);
  const [delivery, setDelivery] = useState("");
  const [newEvidence, setNewEvidence] = useState("");
  const [opinion, setOpinion] = useState("补充说明");
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const current = state.orders.find((o) => o.id === selected);
  const expert = current ? state.experts.find((e) => e.id === current.expertId) : undefined;
  const rows = state.orders.filter(
    (o) =>
      (role !== "expert" || o.expertId === "e1") &&
      (filter === "全部状态" || o.status === filter) &&
      (o.id + o.subject + (state.experts.find((e) => e.id === o.expertId)?.name ?? ""))
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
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
      setError("请填写专业补充意见与独立证据说明。");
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
      setError("请填写评价内容。");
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
              ? "EXPERT ORDERS"
              : role === "admin"
                ? "PLATFORM OPERATIONS"
                : "YOUR EXPERT SERVICES"
          }
          title={role === "user" ? "我的服务订单" : "订单管理"}
          description="AI 研究、专业解读与独立交付，完整记录在同一条服务链路中。"
          action={<DemoLabel>共享 Demo 订单 · 无真实支付</DemoLabel>}
        />
      )}
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label="搜索订单"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索订单编号、项目或专家"
          />
        </div>
        <select aria-label="订单状态" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {orderFilters.map((f) => (
            <option value={f} key={f}>
              {filterLabels[f] ?? f}
            </option>
          ))}
        </select>
        <span className="text-xs text-muted-foreground ml-auto">共 {rows.length} 条记录</span>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              {[
                "订单 / 研究对象",
                "服务专家",
                "服务类型",
                "金额",
                ...(role === "admin" ? ["平台佣金"] : []),
                "状态",
                "创建时间",
                "操作",
              ].map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => {
              const e = state.experts.find((e) => e.id === o.expertId);
              return (
                <tr key={o.id}>
                  <td>
                    <p className="font-medium">{o.subject}</p>
                    <p className="text-[10px] text-muted-foreground font-mono mt-1">{o.id}</p>
                  </td>
                  <td>
                    <span className="flex items-center gap-2">
                      {e && <Avatar expert={e} small />}
                      {e?.name ?? "示例专家"}
                    </span>
                  </td>
                  <td>{o.service}</td>
                  <td>¥{o.amount}</td>
                  {role === "admin" && <td>¥{commissionSplit(o.amount, o.commission).platform}</td>}
                  <td>
                    <Status value={o.status} />
                  </td>
                  <td className="text-muted-foreground font-mono text-[10px]">{o.created}</td>
                  <td>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelected(o.id);
                        setDelivery(o.delivery);
                        setNewEvidence(o.evidence);
                        setOpinion(o.opinion || "补充说明");
                        setRating(o.rating || 5);
                        setFeedback(o.feedback);
                        setError("");
                      }}
                    >
                      查看详情 <ArrowRight />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!rows.length && (
          <div className="empty-state">
            没有符合条件的服务订单。
            {role === "user" && (
              <div className="mt-4">
                <Button asChild variant="outline">
                  <Link to="/app/experts">去寻找专业顾问</Link>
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
          <DialogTitle>服务订单 · {current?.id}</DialogTitle>
          <DialogDescription>共享 Demo 服务记录 · 所有操作仅用于本地演示</DialogDescription>
          {current && (
            <>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {expert && <Avatar expert={expert} small />}
                  <div>
                    <p className="text-sm font-semibold">
                      {expert?.name} · {current.service}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {current.subject} · ¥{current.amount}
                    </p>
                  </div>
                </div>
                <Status value={current.status} />
              </div>
              <div className="bg-muted p-4 rounded-md">
                <h3 className="text-xs font-semibold mb-2">用户研究需求</h3>
                <p className="text-xs leading-7 text-muted-foreground">{current.requirement}</p>
              </div>
              <div className={role === "expert" ? "grid grid-cols-2 gap-5 two-col" : ""}>
                <div>
                  <h3 className="text-xs font-semibold mb-3">AI 原始研究（只读）</h3>
                  <p className="text-xs text-muted-foreground leading-7">
                    Nova Protocol
                    提供示例去中心化金融服务。公开源码已核验，但管理员控制、地址关联与运营信息需进一步核实。
                  </p>
                  <div className="text-[11px] mt-2">
                    <EvidenceList limit={2} />
                  </div>
                  <Button asChild variant="link" className="px-0">
                    <Link to="/app/report/$id" params={{ id: "nova" }}>
                      查看 AI 原始报告 <ArrowRight />
                    </Link>
                  </Button>
                </div>
                {role === "expert" &&
                  (current.status === "accepted" || current.status === "active") && (
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold">专家独立补充与交付</h3>
                      <label className="text-xs block">
                        结论标记
                        <select
                          className="w-full mt-2"
                          value={opinion}
                          onChange={(e) => setOpinion(e.target.value)}
                        >
                          <option>补充说明</option>
                          <option>同意 AI 结论</option>
                          <option>不同意见</option>
                          <option>需要进一步核验</option>
                        </select>
                      </label>
                      <label className="text-xs block">
                        专业补充意见
                        <textarea
                          className="w-full mt-2 min-h-28"
                          aria-label="专业补充意见"
                          value={delivery}
                          onChange={(e) => setDelivery(e.target.value)}
                          placeholder="补充专业判断，说明 AI 研究的局限…"
                        />
                      </label>
                      <label className="text-xs block">
                        独立证据说明
                        <textarea
                          className="w-full mt-2 min-h-20"
                          aria-label="独立证据说明"
                          value={newEvidence}
                          onChange={(e) => setNewEvidence(e.target.value)}
                          placeholder="添加证据来源、时间与核验状态…"
                        />
                      </label>
                      <p className="text-[10px] text-muted-foreground">
                        补充意见与证据独立保存，不覆盖 AI 原始材料。
                      </p>
                      <Button className="w-full" onClick={submitDelivery}>
                        <FileCheck2 />
                        提交最终服务结果
                      </Button>
                    </div>
                  )}
              </div>
              {current.delivery && (
                <div className="border border-border p-4 rounded-md">
                  <h3 className="text-xs font-semibold mb-3 text-primary">
                    专家交付版本 · {current.opinion}
                  </h3>
                  <p className="text-xs leading-7 whitespace-pre-wrap">{current.delivery}</p>
                  <p className="text-xs text-muted-foreground mt-3 leading-7 whitespace-pre-wrap">
                    {current.evidence}
                  </p>
                </div>
              )}
              <div className="flex gap-3 flex-wrap">
                {role === "expert" && current.status === "pending" && (
                  <>
                    <Button onClick={() => change("accept")}>
                      <Check />
                      接受订单
                    </Button>
                    <Button variant="outline" onClick={() => change("reject")}>
                      拒绝订单
                    </Button>
                  </>
                )}
                {role === "expert" && current.status === "accepted" && (
                  <Button variant="outline" onClick={() => change("start")}>
                    开始服务
                  </Button>
                )}
                {role === "user" && current.status === "pending" && (
                  <Button variant="outline" onClick={() => change("reject")}>
                    取消订单
                  </Button>
                )}
                {role === "user" && current.status === "review" && (
                  <Button onClick={() => change("confirm")}>
                    <Check />
                    确认服务完成
                  </Button>
                )}
              </div>
              {role === "user" && current.status === "completed" && !current.rating && (
                <div className="space-y-3 border-t border-border pt-4">
                  <h3 className="text-xs font-semibold">评价专业服务</h3>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Button
                        key={n}
                        variant="ghost"
                        size="icon"
                        aria-label={`${n}星`}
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
                    aria-label="服务评价"
                    className="w-full"
                    placeholder="分享此次服务的体验…"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />
                  <Button onClick={review}>提交评价</Button>
                </div>
              )}
              {current.rating > 0 && (
                <div className="text-xs border-t border-border pt-4">
                  <p className="text-warning">{"★".repeat(current.rating)} · 已评价</p>
                  <p className="mt-2 text-muted-foreground">{current.feedback}</p>
                </div>
              )}
              {error && (
                <p role="alert" className="text-xs text-destructive">
                  {error}
                </p>
              )}
              <p className="text-[10px] text-muted-foreground">
                沟通记录：已创建 Demo 订单 → 状态与独立交付随操作同步。专家服务不保证投资结果。
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function ExpertDashboard() {
  const { state, update } = useDemo();
  const expert = state.experts.find((e) => e.id === "e1");
  const orders = state.orders.filter((o) => o.expertId === "e1");
  const [saved, setSaved] = useState(false);
  return (
    <div className="fade-in">
      <PageHeading
        eyebrow="YOUR EXPERT WORKSPACE"
        title={`欢迎回来，${state.profileName}。`}
        description="让你的专业经验，成为他人研究中重要的一环。"
        action={<DemoLabel>专家身份为模拟角色</DemoLabel>}
      />
      <div className="metric-grid">
        <Metric
          label="今日订单"
          value={orders.filter((o) => o.created.startsWith("2026-12-04")).length}
        />
        <Metric label="待处理订单" value={orders.filter((o) => o.status === "pending").length} />
        <Metric label="已完成服务" value={orders.filter((o) => o.status === "completed").length} />
        <Metric label="累计收益" value={`¥${expertEarnings(state.orders, "e1").toFixed(2)}`} />
      </div>
      <div className="grid grid-cols-[1.4fr_1fr] gap-6 two-col">
        <div className="panel">
          <div className="flex justify-between items-center">
            <h2 className="panel-title mb-0">接单状态</h2>
            <div className="flex gap-3 items-center text-xs">
              <span className={expert?.online ? "text-success" : "text-muted-foreground"}>
                {expert?.online ? "在线接单" : "已暂停接单"}
              </span>
              <Switch
                aria-label="在线接单"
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
              每日接单上限
              <input
                aria-label="每日接单上限"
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
              可预约时段
              <input
                aria-label="可预约时段"
                className="w-full mt-2"
                value={state.schedule}
                onChange={(e) => update((s) => ({ ...s, schedule: e.target.value }))}
              />
            </label>
          </div>
          <Button variant="outline" size="sm" className="mt-5" onClick={() => setSaved(true)}>
            <Check />
            {saved ? "设置已保存" : "保存接单设置"}
          </Button>
        </div>
        <div className="panel">
          <h2 className="panel-title">专业服务表现</h2>
          <div className="flex items-center gap-3">
            <span className="text-4xl font-semibold">{expert?.rating ?? 4.9}</span>
            <span className="text-warning">★★★★★</span>
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-7">
            Demo 综合评分 · 示例完成率 98%
            <br />
            平均响应：{expert?.response}
            <br />
            交付标准：保留原始报告、独立补充证据。
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center mt-9 mb-4">
        <h2 className="text-lg">最新服务订单</h2>
        <Button asChild variant="link">
          <Link to="/expert/orders">
            全部订单 <ArrowRight />
          </Link>
        </Button>
      </div>
      <Orders role="expert" embedded />
    </div>
  );
}
export function ServicesPage() {
  const { state, update } = useDemo();
  const expert = state.experts.find((e) => e.id === "e1");
  const [saved, setSaved] = useState(false);
  return (
    <div>
      <PageHeading
        eyebrow="YOUR PROFESSIONAL SERVICES"
        title="我的服务"
        description="按专业领域设置服务内容、价格与可预约时间。"
        action={<DemoLabel />}
      />
      <div className="panel mt-8">
        <div className="flex items-center justify-between">
          <h2 className="panel-title mb-0">服务设置</h2>
          <Switch
            aria-label="接受新订单"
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
            服务起始价格（Demo 元）
            <input
              className="w-full mt-2"
              aria-label="服务价格"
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
            预约时段
            <input
              className="w-full mt-2"
              value={state.schedule}
              onChange={(ev) => update((s) => ({ ...s, schedule: ev.target.value }))}
            />
          </label>
        </div>
        <h3 className="text-sm mt-8 mb-4">可提供的服务类型</h3>
        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4">
          {[
            "即时在线解读",
            "预约解读",
            "单项指标解释",
            "合约风险复核",
            "项目报告复核",
            "定制研究服务",
          ].map((v) => (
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
              {v}
            </label>
          ))}
        </div>
        <Button className="mt-7" onClick={() => setSaved(true)}>
          <Check />
          {saved ? "服务设置已保存" : "保存服务设置"}
        </Button>
        <p className="text-[10px] text-muted-foreground mt-4">
          价格与服务内容同步到用户专家市场；所有金额均为演示参数。
        </p>
      </div>
    </div>
  );
}
export function ProfilePage({ expert = false }: { expert?: boolean }) {
  const { state, update } = useDemo();
  const [name, setName] = useState(expert ? state.profileName : "Demo 体验用户");
  const [bio, setBio] = useState(expert ? state.profileBio : "关注证据驱动的 Web3 项目研究。");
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
          setBio(value.bio);
          setEmail(value.email);
        }
      }
    } catch {}
  }, [expert, state.profileName, state.profileBio]);
  return (
    <div>
      <PageHeading
        eyebrow={expert ? "YOUR EXPERT IDENTITY" : "YOUR ACCOUNT"}
        title={expert ? "专家资料" : "个人中心"}
        description="演示身份与本地资料，不涉及真实注册或身份认证。"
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
              } catch {}
            }
            setSaved(true);
          }}
        >
          <h2 className="panel-title">{expert ? "公开专业资料" : "账户资料"}</h2>
          <label className="text-xs block">
            {expert ? "公开姓名" : "显示名称"}
            <input
              className="w-full mt-2"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="text-xs block">
            {expert ? "专业介绍" : "个人介绍"}
            <textarea
              className="w-full min-h-32 mt-2"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </label>
          <label className="text-xs block">
            联系邮箱
            <input
              className="w-full mt-2"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <Button type="submit">
            <Check />
            {saved ? "资料已保存" : "保存资料"}
          </Button>
        </form>
        <div className="panel">
          <h2 className="panel-title">Demo 角色切换</h2>
          <p className="text-xs text-muted-foreground leading-7 mb-6">
            在同一个浏览器中体验用户、专家与平台运营的完整协作流程。
          </p>
          <div className="space-y-3">
            <Button asChild variant="outline" className="w-full">
              <Link to="/app">
                用户研究工作台 <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/expert/dashboard">
                专家服务工作台 <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/admin">
                平台管理后台 <ArrowRight />
              </Link>
            </Button>
          </div>
          {expert && (
            <p className="text-xs text-muted-foreground leading-7 mt-5">
              示例认证：智能合约研究领域
              <br />
              认证资料与经历仅为演示，不是真实资质。
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export function EarningsPage() {
  const { state } = useDemo();
  const completed = state.orders.filter((o) => o.expertId === "e1" && o.status === "completed");
  const pending = state.orders
    .filter((o) => o.expertId === "e1" && o.status === "review")
    .reduce((s, o) => s + commissionSplit(o.amount, o.commission).expert, 0);
  const total = expertEarnings(state.orders, "e1");
  return (
    <div>
      <PageHeading
        eyebrow="YOUR PROFESSIONAL EARNINGS"
        title="收益中心"
        description="每次专业服务的收益与平台分配，都清晰可查。"
        action={<DemoLabel>所有金额均为示例 · 不可提现</DemoLabel>}
      />
      <div className="metric-grid">
        <Metric label="累计服务收入" value={`¥${total.toFixed(2)}`} />
        <Metric label="待用户确认金额" value={`¥${pending.toFixed(2)}`} />
        <Metric label="已结算金额" value={`¥${total.toFixed(2)}`} />
        <Metric
          label="平台服务佣金"
          value={`¥${completed.reduce((s, o) => s + commissionSplit(o.amount, o.commission).platform, 0).toFixed(2)}`}
        />
      </div>
      <div className="panel mb-6">
        <h2 className="panel-title">服务收入趋势 · Demo</h2>
        <LineChart />
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>订单编号</th>
              <th>服务项目</th>
              <th>订单金额</th>
              <th>平台佣金</th>
              <th>专家获得</th>
              <th>结算状态</th>
            </tr>
          </thead>
          <tbody>
            {completed.map((o) => (
              <tr key={o.id}>
                <td className="font-mono">{o.id}</td>
                <td>{o.service}</td>
                <td>¥{o.amount}</td>
                <td>¥{commissionSplit(o.amount, o.commission).platform}</td>
                <td className="text-success">¥{commissionSplit(o.amount, o.commission).expert}</td>
                <td>
                  <Status value="completed" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!completed.length && (
          <div className="empty-state">
            尚无完成的服务订单。用户确认交付后，收益将在这里同步显示。
          </div>
        )}
      </div>
      <p className="text-[11px] text-muted-foreground mt-5">
        当前 Demo 假定用户确认后即时结算。正式佣金与结算政策尚未确定。
      </p>
    </div>
  );
}
export function AdminHome({ analytics = false }: { analytics?: boolean }) {
  const { state } = useDemo();
  const [range, setRange] = useState("近 30 天");
  const completed = state.orders.filter((o) => o.status === "completed");
  const revenue = completed.reduce(
    (s, o) => s + commissionSplit(o.amount, o.commission).platform,
    0,
  );
  const multiplier = range === "近 7 天" ? 0.35 : range === "近 90 天" ? 2.6 : 1;
  return (
    <div className="fade-in">
      <PageHeading
        eyebrow="PLATFORM OVERVIEW"
        title={analytics ? "平台数据分析" : "平台运行概览"}
        description="统一查看研究、专家服务与订单表现，跟踪平台协作链路。"
        action={
          <div className="flex gap-3 items-center">
            <DemoLabel />
            <select
              aria-label="统计时间范围"
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option>近 7 天</option>
              <option>近 30 天</option>
              <option>近 90 天</option>
            </select>
          </div>
        }
      />
      <div className="metric-grid">
        <Metric label="注册用户 · Demo" value={Math.round(1286 * multiplier).toLocaleString()} />
        <Metric label="累计研究任务" value={state.research.length} />
        <Metric label="注册专家" value={state.experts.length} />
        <Metric label="平台服务收入" value={`¥${revenue.toFixed(2)}`} />
      </div>
      <div className="grid grid-cols-2 gap-6 two-col">
        <div className="panel">
          <h2 className="panel-title">研究与用户增长 · {range}</h2>
          <LineChart short={range === "近 7 天"} />
          <div className="flex gap-5 text-[10px] text-muted-foreground mt-5">
            <span className="flex gap-2 items-center">
              <span className="size-2 bg-primary rounded-full" />
              研究任务
            </span>
            <span className="flex gap-2 items-center">
              <span className="size-2 bg-success rounded-full" />
              活跃用户
            </span>
            <span className="ml-auto">模拟趋势</span>
          </div>
        </div>
        <div className="panel">
          <h2 className="panel-title">服务订单增长 · Demo</h2>
          <div className="bar-chart">
            {[35, 48, 39, 62, 56, 78, 91, 85, 112, 126].map((n, i) => (
              <div className="bar-column" key={i}>
                <svg width="36" height="140" viewBox="0 0 36 140" aria-label={`示例周 ${i + 1}`}>
                  <rect
                    x="0"
                    y={140 - n * (range === "近 7 天" ? 0.75 : 1)}
                    width="36"
                    height={n * (range === "近 7 天" ? 0.75 : 1)}
                    rx="3"
                    fill="var(--primary)"
                    opacity={i % 2 ? 0.55 : 0.9}
                  />
                </svg>
                <span>W{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="metric-grid">
        <Metric
          label="专业研究使用量"
          value={state.research.filter((r) => r.mode === "pro").length}
        />
        <Metric
          label="订单完成率"
          value={`${Math.round((completed.length / Math.max(1, state.orders.length)) * 100)}%`}
        />
        <Metric
          label="待审核专家"
          value={state.experts.filter((e) => e.review === "pending").length}
        />
        <Metric label="已完成订单" value={completed.length} />
      </div>
      {analytics ? (
        <div className="panel">
          <h2 className="panel-title">转化与服务指标</h2>
          <div className="grid grid-cols-3 max-md:grid-cols-2 gap-6">
            {[
              ["普通模式使用量", state.research.filter((r) => r.mode === "normal").length],
              [
                "专业模式占比",
                `${Math.round((state.research.filter((r) => r.mode === "pro").length / Math.max(1, state.research.length)) * 100)}%`,
              ],
              ["专家服务转化率", "暂无可验证数据"],
              ["专家复购率", "暂无可验证数据"],
              ["用户活跃度", "Demo 示例趋势"],
              ["平台佣金收入", `¥${revenue}`],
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
            <h2 className="text-lg">最近服务订单</h2>
            <Button asChild variant="link">
              <Link to="/admin/orders">
                查看全部 <ArrowRight />
              </Link>
            </Button>
          </div>
          <Orders role="admin" embedded />
        </>
      )}
      <p className="text-[10px] text-muted-foreground mt-6">
        用户规模与趋势为模拟样例；研究、专家、订单与佣金数据根据当前 Demo 操作同步计算。
      </p>
    </div>
  );
}
export function AdminExperts() {
  const { state, update } = useDemo();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const expert = state.experts.find((e) => e.id === selected);
  const rows = state.experts.filter(
    (e) =>
      (filter === "all" || e.review === filter) &&
      (e.name + e.field).toLowerCase().includes(search.toLowerCase()),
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
        eyebrow="EXPERT QUALITY CONTROL"
        title="专家审核"
        description="专业领域、服务标准与示例资料的审核管理。"
        action={<DemoLabel />}
      />
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label="搜索审核专家"
            placeholder="搜索姓名或专业领域"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select aria-label="审核状态" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">全部审核状态</option>
          <option value="pending">待审核</option>
          <option value="approved">审核通过</option>
          <option value="materials">需要补充材料</option>
          <option value="rejected">已拒绝</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>申请专家</th>
              <th>申请领域</th>
              <th>认证等级</th>
              <th>申请时间</th>
              <th>审核状态</th>
              <th>操作</th>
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
                <td>{e.field}</td>
                <td>示例专业认证</td>
                <td>2026-12-03</td>
                <td>
                  {e.review === "pending" ? (
                    <span className="status pending">待审核</span>
                  ) : (
                    <Status value={e.review} />
                  )}
                </td>
                <td>
                  <Button variant="ghost" size="sm" onClick={() => setSelected(e.id)}>
                    查看资料 <ArrowRight />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="empty-state">没有符合条件的申请资料。</div>}
      </div>
      <Dialog
        open={Boolean(expert)}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogTitle>审核专家 · {expert?.name}</DialogTitle>
          <DialogDescription>Demo 示例资质，不表示真实专业认证。</DialogDescription>
          {expert && (
            <>
              <div className="flex gap-3 items-center">
                <Avatar expert={expert} />
                <div>
                  <p className="font-semibold">{expert.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">申请领域：{expert.field}</p>
                </div>
              </div>
              <p className="text-sm leading-8 text-muted-foreground">{expert.bio}</p>
              <div className="bg-muted p-4 text-xs leading-7 rounded-md">
                提交材料：Demo 研究作品、服务标准、专业介绍。
                <br />
                示例公开作品：Nova Protocol 研究复核。
              </div>
              <Button asChild variant="outline">
                <Link to="/app/experts/$id" params={{ id: expert.id }}>
                  查看完整示例资料
                </Link>
              </Button>
              <div className="flex gap-2 flex-wrap">
                <Button onClick={() => review("approved")}>
                  <Check />
                  审核通过
                </Button>
                <Button variant="outline" onClick={() => review("materials")}>
                  要求补充材料
                </Button>
                <Button variant="destructive" onClick={() => review("rejected")}>
                  拒绝申请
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
  const { state } = useDemo();
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("all");
  const rows = state.research.filter(
    (r) =>
      r.subject.toLowerCase().includes(search.toLowerCase()) && (mode === "all" || r.mode === mode),
  );
  return (
    <div>
      <PageHeading
        eyebrow="RESEARCH OPERATIONS"
        title="研究任务管理"
        description="查看任务执行、模拟数据获取与报告生成状态。"
        action={<DemoLabel />}
      />
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label="搜索管理研究"
            placeholder="搜索研究对象"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select aria-label="管理研究模式" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="all">全部模式</option>
          <option value="normal">普通模式</option>
          <option value="pro">专业模式</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              {[
                "任务 / 研究对象",
                "研究模式",
                "创建时间",
                "执行状态",
                "数据获取",
                "报告状态",
                "操作",
              ].map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>
                  <p>{r.subject}</p>
                  <p className="font-mono text-[10px] text-muted-foreground mt-1">{r.id}</p>
                </td>
                <td>{r.mode === "pro" ? "专业模式" : "普通模式"}</td>
                <td>{r.created}</td>
                <td>
                  <Status value="completed" />
                </td>
                <td>模拟数据 · 非实时</td>
                <td>已生成</td>
                <td>
                  <Button asChild variant="ghost" size="sm">
                    {r.mode === "pro" ? (
                      <Link to="/app/report/$id/pro" params={{ id: r.id }}>
                        查看报告 <ArrowRight />
                      </Link>
                    ) : (
                      <Link to="/app/report/$id" params={{ id: r.id }}>
                        查看报告 <ArrowRight />
                      </Link>
                    )}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="empty-state">没有找到研究任务。</div>}
      </div>
    </div>
  );
}
