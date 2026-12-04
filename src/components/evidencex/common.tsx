import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  CircleHelp,
  FileCheck2,
  Network,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { evidence, type Evidence, type Expert } from "@/lib/demo/model";
import expert0 from "@/assets/expert-0.webp.asset.json";
import expert1 from "@/assets/expert-1.webp.asset.json";
import expert2 from "@/assets/expert-2.webp.asset.json";
import expert3 from "@/assets/expert-3.webp.asset.json";
import expert4 from "@/assets/expert-4.webp.asset.json";
import expert5 from "@/assets/expert-5.webp.asset.json";
const portraits = [expert0.url, expert1.url, expert2.url, expert3.url, expert4.url, expert5.url];
export function Logo() {
  return (
    <Link to="/" className="brand-logo" aria-label="EvidenceX 首页">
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
export function DemoLabel({ children = "DEMO · 示例数据" }: { children?: ReactNode }) {
  return (
    <span className="demo-label">
      <span className="size-1 rounded-full bg-warning" />
      {children}
    </span>
  );
}
const labels: Record<string, string> = {
  verified: "已核实",
  needs_attention: "需要关注",
  unconfirmed: "尚未确认",
  pending: "待接单",
  accepted: "已接单",
  active: "服务进行中",
  review: "待用户确认",
  completed: "已完成",
  cancelled: "已取消",
  approved: "审核通过",
  materials: "需补充材料",
  rejected: "已拒绝",
};
export function Status({ value }: { value: string }) {
  return (
    <span className={`status ${value}`}>
      {value === "verified" || value === "completed" ? (
        <Check size={11} />
      ) : (
        <span className="size-1 rounded-full bg-current" />
      )}
      {labels[value] ?? value}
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
  return (
    <img
      src={portraits[expert.avatar] ?? expert0.url}
      alt={`${expert.name} · Demo 专家头像`}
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
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="text-[10px] text-muted-foreground">{note ?? "Demo 示例统计"}</div>
    </div>
  );
}
export function EvidenceButton({ item, compact = false }: { item: Evidence; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
        {compact ? (
          <CircleHelp size={13} />
        ) : (
          <>
            查看依据 <ArrowRight size={12} />
          </>
        )}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>证据详情 · 虚构项目演示信息</DialogDescription>
          <Status value={item.status} />
          <div className="space-y-3 text-sm leading-7">
            <p>{item.description}</p>
            <dl className="grid grid-cols-[90px_1fr] gap-y-3 text-xs">
              <dt className="text-muted-foreground">数据来源</dt>
              <dd>{item.source}</dd>
              <dt className="text-muted-foreground">更新时间</dt>
              <dd>{item.updated}</dd>
              <dt className="text-muted-foreground">证据属性</dt>
              <dd>{item.kind}</dd>
              <dt className="text-muted-foreground">原始材料</dt>
              <dd>Demo 证据快照 {item.id} · 无真实链上查询</dd>
            </dl>
          </div>
          <p className="text-xs text-muted-foreground">
            已核实表示演示证据的一致性，不等于投资安全或收益保证。
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function EvidenceList({ limit = 5 }: { limit?: number }) {
  return (
    <div>
      {evidence.slice(0, limit).map((e) => (
        <div className="evidence-row" key={e.id}>
          <div>
            <h3>{e.title}</h3>
            <p>{e.source}</p>
          </div>
          <div className="flex items-center gap-2">
            <Status value={e.status} />
            <EvidenceButton item={e} compact />
          </div>
        </div>
      ))}
    </div>
  );
}
export function LineChart({ short = false }: { short?: boolean }) {
  return (
    <svg
      className="chart-svg"
      viewBox="0 0 650 170"
      role="img"
      aria-label="Demo 研究任务与专家订单趋势图"
    >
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
  return (
    <div className="mt-8 border-t border-border pt-5 text-[11px] leading-6 text-muted-foreground">
      <span className="font-medium">研究声明：</span>所有 Nova Protocol 数据均为虚构 Demo
      示例，不是真实链上数据。研究结论与专家服务仅用于信息解释与研究演示，不构成投资建议，也不保证投资结果。
    </div>
  );
}
export function ExpertCTA() {
  return (
    <div className="panel">
      <div className="value-icon">
        <Network size={21} />
      </div>
      <h3 className="text-base leading-7">
        AI 负责效率，
        <br />
        专家负责专业判断。
      </h3>
      <p className="text-xs text-muted-foreground leading-7 my-4">
        邀请专业人士解释、复核或补充研究，保留每一步的证据。
      </p>
      <Button asChild className="w-full">
        <Link to="/app/experts">
          找专家帮我解读 <ArrowRight />
        </Link>
      </Button>
      <p className="text-[10px] text-muted-foreground mt-3">专家资料与服务价格为 Demo 示例</p>
    </div>
  );
}
export function Preview() {
  return (
    <div className="preview-window">
      <div className="preview-top">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
          <span>EvidenceX / Research Workspace</span>
        </div>
        <DemoLabel />
      </div>
      <div className="preview-body">
        <div className="preview-sidebar">
          <div>
            <Sparkles size={14} />
            新建研究
          </div>
          <div>
            <FileCheck2 size={14} />
            我的研究
          </div>
          <div>
            <ShieldCheck size={14} />
            专业研究
          </div>
          <div>
            <Network size={14} />
            专家服务
          </div>
          <p className="text-[9px] text-muted-foreground mt-20 px-2">AI + HUMAN EXPERTISE</p>
        </div>
        <div className="preview-report">
          <div className="flex items-center justify-between mb-5">
            <span className="tag">项目研究报告</span>
            <Status value="completed" />
          </div>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-md bg-brand text-brand-foreground grid place-items-center text-xl font-bold">
              N<span className="sr-only">Nova Protocol</span>
            </div>
            <div>
              <h3>Nova Protocol</h3>
              <p className="text-[10px] text-muted-foreground mt-1">
                DeFi · Ethereum · 虚构演示项目
              </p>
            </div>
          </div>
          <div className="conclusion my-5 py-3 px-4 text-xs">
            <span className="font-semibold">一句话调查结论</span>
            <p className="mt-1">公开信息具有一定可验证性，部分关键权限与持仓关联仍需进一步核实。</p>
          </div>
          {evidence.slice(0, 3).map((e) => (
            <div key={e.id} className="flex justify-between items-center gap-3 text-[11px] py-2">
              <span className="flex gap-2 items-center">
                <FileCheck2 size={12} className="text-muted-foreground" />
                {e.title}
              </span>
              <Status value={e.status} />
            </div>
          ))}
        </div>
        <div className="preview-experts">
          <p className="text-xs font-semibold mb-1">让专业人士再看一眼</p>
          <p className="text-[10px] text-muted-foreground mb-5">基于研究领域推荐 · Demo</p>
          <div className="flex items-center gap-3">
            <div className="avatar avatar-small grid place-items-center text-primary font-bold">
              陈
            </div>
            <div>
              <p className="text-xs font-semibold">
                陈亦舟 <span className="online-dot ml-1" />
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">智能合约研究顾问</p>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-[10px] text-muted-foreground">
            <span>★ 4.9 · 128 次服务</span>
            <span>¥180 起</span>
          </div>
          <Button asChild variant="outline" className="w-full mt-4" size="sm">
            <Link to="/app/experts">
              邀请专家解读 <ArrowRight />
            </Link>
          </Button>
          <div className="border-t border-border mt-6 pt-4">
            <p className="text-[10px] text-muted-foreground mb-3">研究任务已完成</p>
            <div className="flex items-center gap-2 text-[10px] text-success">
              <Check size={12} />
              证据整理 <span className="ml-auto">5 / 5</span>
            </div>
            <div className="h-1 bg-success-soft mt-2 rounded-full">
              <div className="h-1 bg-success rounded-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
