import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock3, Search, Star, Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDemo } from "@/lib/demo/store";
import { type Expert } from "@/lib/demo/model";
import { Avatar, DemoLabel, PageHeading, Disclaimer } from "./common";
export function ExpertCard({ expert }: { expert: Expert }) {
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
              在线
            </>
          ) : (
            <>
              <span className="size-1.5 rounded-full bg-border" />
              预约
            </>
          )}
        </span>
      </div>
      <div className="flex gap-2 items-center mt-5">
        <span className="tag">{expert.field}</span>
        <span className="text-[10px] flex gap-1 items-center text-muted-foreground">
          <BadgeCheck size={12} className="text-primary" />
          示例认证
        </span>
      </div>
      <p className="text-xs text-muted-foreground leading-7 mt-3 min-h-14">
        {expert.bio.slice(0, 51)}。
      </p>
      <div className="flex gap-3 text-[11px] text-muted-foreground mt-3">
        <span className="flex items-center gap-1">
          <Star size={12} className="text-warning" />
          {expert.rating.toFixed(1)}
        </span>
        <span>{expert.count} 次服务</span>
        <span>响应 {expert.response.replace("约 ", "")}</span>
      </div>
      <div className="flex justify-between items-center mt-5 pt-4 border-t border-border">
        <div>
          <span className="text-lg font-semibold">¥{expert.price}</span>
          <span className="text-[10px] text-muted-foreground ml-1">/ 起</span>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/app/experts/$id" params={{ id: expert.id }}>
            查看详情 <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-3">
        <DemoLabel>Demo 专家 · 示例资质及服务记录</DemoLabel>
      </div>
    </article>
  );
}
export function ExpertMarket({ publicPage = false }: { publicPage?: boolean }) {
  const { state } = useDemo();
  const [search, setSearch] = useState("");
  const [field, setField] = useState("全部领域");
  const [online, setOnline] = useState("全部状态");
  const [service, setService] = useState("全部服务");
  const [price, setPrice] = useState("不限价格");
  const [sort, setSort] = useState("推荐排序");
  const [rating, setRating] = useState("全部评分");
  const [level, setLevel] = useState("全部认证");
  let filtered = state.experts.filter(
    (e) =>
      (e.name + e.field + e.english).toLowerCase().includes(search.toLowerCase()) &&
      (field === "全部领域" || e.field === field) &&
      (online === "全部状态" ||
        (online === "在线接单" && e.online) ||
        (online === "可预约" && !e.online)) &&
      (service === "全部服务" || e.services.includes(service)) &&
      (price === "不限价格" || e.price <= 200) &&
      (rating === "全部评分" || e.rating >= 4.9) &&
      (level === "全部认证" || e.review === "approved"),
  );
  filtered = [...filtered].sort((a, b) =>
    sort === "价格从低到高"
      ? a.price - b.price
      : sort === "评分优先"
        ? b.rating - a.rating
        : Number(b.online) - Number(a.online) || b.rating - a.rating,
  );
  return (
    <div className={publicPage ? "container-page section fade-in" : "fade-in"}>
      <PageHeading
        eyebrow="HUMAN EXPERTISE"
        title="AI 之外，多一份专业判断。"
        description="连接真正理解你研究问题的专业人士，让每个重要结论都有依据。"
        action={<DemoLabel />}
      />
      <div className="filters">
        <div className="search-field">
          <Search />
          <input
            aria-label="搜索专家"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索专家、专业领域"
          />
        </div>
        <select aria-label="专业领域" value={field} onChange={(e) => setField(e.target.value)}>
          {["全部领域", ...state.experts.map((e) => e.field)].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="在线状态" value={online} onChange={(e) => setOnline(e.target.value)}>
          {["全部状态", "在线接单", "可预约"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="服务类型" value={service} onChange={(e) => setService(e.target.value)}>
          {[
            "全部服务",
            "即时在线解读",
            "预约解读",
            "单项指标解释",
            "合约风险复核",
            "项目报告复核",
            "定制研究服务",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="价格范围" value={price} onChange={(e) => setPrice(e.target.value)}>
          <option>不限价格</option>
          <option>¥200 以内</option>
        </select>
        <select aria-label="专家评分" value={rating} onChange={(e) => setRating(e.target.value)}>
          <option>全部评分</option>
          <option>4.9 分及以上</option>
        </select>
        <select aria-label="认证等级" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option>全部认证</option>
          <option>示例认证已通过</option>
        </select>
      </div>
      <div className="flex justify-between items-center mb-6 text-xs text-muted-foreground">
        <span>找到 {filtered.length} 位专业顾问 · 所有资料为 Demo 示例</span>
        <select aria-label="专家排序" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option>推荐排序</option>
          <option>价格从低到高</option>
          <option>评分优先</option>
        </select>
      </div>
      <div className="expert-grid">
        {filtered.map((e) => (
          <ExpertCard expert={e} key={e.id} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          没有符合条件的专家，请调整筛选条件。
          <div className="mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setField("全部领域");
                setOnline("全部状态");
                setService("全部服务");
                setPrice("不限价格");
                setRating("全部评分");
                setLevel("全部认证");
              }}
            >
              清除筛选
            </Button>
          </div>
        </div>
      )}
      <Disclaimer />
    </div>
  );
}
export function ExpertDetail({ id }: { id: string }) {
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
        未找到专家资料。
        <Button asChild variant="link">
          <Link to="/app/experts">返回专家市场</Link>
        </Button>
      </div>
    );
  const selected = service || expert.services[0] || "项目报告复核";
  const total = selected === "定制研究服务" ? expert.price * 2 : expert.price;
  function book() {
    if (!expert) return;
    if (!requirement.trim()) {
      setError("请填写希望专家帮助解答的研究问题。");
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
      requirement: requirement + (selected === "预约解读" ? ` · 预约时间 ${slot}` : ""),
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
        <Link to="/app/experts">← 返回专家市场</Link>
      </Button>
      <div className="panel">
        <div className="flex items-start justify-between gap-5 flex-wrap">
          <div className="flex gap-5 items-center">
            <Avatar expert={expert} large />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="page-title">{expert.name}</h1>
                <DemoLabel>Demo 示例专家</DemoLabel>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {expert.english} · {expert.title}
              </p>
              <div className="flex items-center gap-4 mt-4 text-xs">
                <span className="tag">
                  <BadgeCheck size={12} />
                  示例专业认证
                </span>
                <span className="flex items-center gap-1 text-warning">
                  <Star size={12} />
                  {expert.rating}
                </span>
                <span className="text-muted-foreground">{expert.count} 次示例服务</span>
              </div>
            </div>
          </div>
          <span className="status verified">{expert.online ? "在线接单" : "可预约服务"}</span>
        </div>
      </div>
      <div className="report-layout">
        <div className="space-y-6">
          <div className="panel">
            <h2 className="panel-title">专业介绍</h2>
            <p className="text-sm leading-8 text-muted-foreground">{expert.bio}</p>
            <div className="mt-6 grid grid-cols-2 gap-5 text-xs">
              <div>
                <h3 className="font-semibold mb-3">擅长领域</h3>
                <span className="tag">{expert.field}</span>
                <span className="tag ml-2">Web3 研究</span>
              </div>
              <div>
                <h3 className="font-semibold mb-3">示例服务标准</h3>
                <p className="text-muted-foreground leading-7">
                  独立补充证据 · 结论局限说明 · 保留原始报告
                </p>
              </div>
            </div>
          </div>
          <div className="panel">
            <h2 className="panel-title">服务项目</h2>
            {expert.services.map((s, i) => (
              <div className="evidence-row" key={s}>
                <div>
                  <h3>{s}</h3>
                  <p>
                    {i === 0
                      ? "围绕当前报告提供清晰的专业解释"
                      : "研究补充、证据整理与独立复核意见"}
                  </p>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="font-semibold">
                    ¥{s === "定制研究服务" ? expert.price * 2 : expert.price}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setService(s);
                      setBooking(true);
                    }}
                  >
                    选择服务
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="panel">
            <h2 className="panel-title">公开作品与服务评价</h2>
            <p className="text-xs text-muted-foreground mb-5">
              以下为 Demo 示例，不代表真实作品、经历或用户评价。
            </p>
            <p className="text-sm font-medium">《Nova Protocol：证据驱动的权限研究》</p>
            <Button asChild variant="link" className="px-0 mt-2">
              <Link to="/app/report/$id/pro" params={{ id: "nova" }}>
                查看示例研究作品 <ArrowRight />
              </Link>
            </Button>
            <div className="border-t border-border mt-4 pt-5">
              <p className="text-warning text-xs">★★★★★</p>
              <p className="text-sm mt-3">“将复杂的权限问题解释得很清楚，也明确指出了证据局限。”</p>
              <p className="text-[10px] text-muted-foreground mt-3">Demo 用户 · 示例评价</p>
            </div>
          </div>
        </div>
        <aside>
          <div className="panel">
            <h2 className="panel-title">邀请专家解读</h2>
            <div className="metric-value">
              ¥{expert.price}
              <span className="text-xs font-normal text-muted-foreground"> / 起</span>
            </div>
            <p className="text-xs text-muted-foreground leading-7 mb-5">
              研究项目：Nova Protocol
              <br />
              平均响应：{expert.response}
              <br />
              示例完成率：98%
            </p>
            <Button className="w-full" onClick={() => setBooking(true)}>
              {expert.online ? <MessageSquare /> : <Clock3 />}
              {expert.online ? "立即咨询" : "预约解读"}
            </Button>
            <Button
              variant="outline"
              className="w-full mt-3"
              onClick={() => {
                setService("预约解读");
                setBooking(true);
              }}
            >
              预约专业服务
            </Button>
            <p className="text-[10px] text-muted-foreground leading-6 mt-4">
              模拟订单，不发生真实付款。专家意见不构成投资建议。
            </p>
          </div>
        </aside>
      </div>
      <Dialog open={booking} onOpenChange={setBooking}>
        <DialogContent>
          <DialogTitle>预约 {expert.name} 的专业服务</DialogTitle>
          <DialogDescription>Demo 订单 · 不会发起真实支付</DialogDescription>
          <label className="text-xs">
            服务项目
            <select
              className="w-full mt-2"
              value={selected}
              onChange={(e) => setService(e.target.value)}
            >
              {[...new Set([...expert.services, "预约解读"])].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          {selected === "预约解读" && (
            <label className="text-xs">
              预约时间
              <input
                type="datetime-local"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full mt-2"
              />
            </label>
          )}
          <label className="text-xs">
            研究需求
            <textarea
              aria-label="研究需求"
              className="w-full mt-2 min-h-24"
              placeholder="希望专家帮你理解哪些信息？"
              value={requirement}
              onChange={(e) => {
                setRequirement(e.target.value);
                setError("");
              }}
            />
          </label>
          <div className="flex justify-between items-center py-3 border-y border-border text-sm">
            <span>服务金额（Demo）</span>
            <strong>¥{total}</strong>
          </div>
          {error && (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          )}
          <Button onClick={book}>
            <Check />
            确认模拟预约
          </Button>
        </DialogContent>
      </Dialog>
      <Disclaimer />
    </div>
  );
}
