import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  Clock3,
  FileCheck2,
  GitBranch,
  Layers3,
  Loader2,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDemo } from "@/lib/demo/store";
import { evidence } from "@/lib/demo/model";
import {
  DemoLabel,
  PageHeading,
  Status,
  EvidenceButton,
  EvidenceList,
  ExpertCTA,
  Disclaimer,
  LineChart,
} from "./common";
const stages = [
  "正在识别研究对象",
  "正在收集公开资料",
  "正在查询多维度数据",
  "正在整理研究证据",
  "正在生成研究报告",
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
  const navigate = useNavigate();
  const [subject, setSubject] = useState("");
  const [type, setType] = useState("项目研究");
  const [mode, setMode] = useState<"normal" | "pro">(proOnly ? "pro" : "normal");
  const [progress, setProgress] = useState(-1);
  const [search, setSearch] = useState(initialSearch);
  useEffect(() => setSearch(initialSearch), [initialSearch]);
  const [filter, setFilter] = useState("全部类型");
  const [sort, setSort] = useState("最新优先");
  const [error, setError] = useState("");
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
        created: new Date().toLocaleString("sv-SE").slice(0, 16),
        status: "completed",
      });
      setProgress(-1);
      navigate({ to: mode === "pro" ? "/app/report/$id/pro" : "/app/report/$id", params: { id } });
    }, 650);
    return () => clearTimeout(timer);
  }, [progress]);
  let rows = state.research.filter(
    (r) =>
      r.subject.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "全部类型" || r.type === filter) &&
      (!proOnly || r.mode === "pro"),
  );
  if (sort === "最早优先") rows = [...rows].reverse();
  return (
    <div className="fade-in">
      <PageHeading
        eyebrow="YOUR RESEARCH WORKSPACE"
        title={historyOnly ? "我的研究" : proOnly ? "专业研究" : "你想研究什么？"}
        description={
          historyOnly
            ? "每次调查、每条证据、每份研究报告，都在这里。"
            : "从一个问题出发，让 AI 整理信息，让证据支持判断。"
        }
        action={<DemoLabel>演示工作台 · 无真实数据查询</DemoLabel>}
      />
      {!historyOnly && (
        <div className="panel mt-7">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Sparkles size={18} />
            <span className="text-xs font-semibold">新建研究</span>
          </div>
          <textarea
            className="research-input"
            aria-label="研究对象"
            placeholder="输入项目名称、代币合约地址、钱包地址或研究问题…"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setError("");
            }}
          />
          <div className="flex gap-2 flex-wrap pb-5 border-b border-border">
            <span className="text-[11px] text-muted-foreground self-center mr-2">试试研究</span>
            {["Nova Protocol", "Nova · 合约权限", "Nova · 示例钱包"].map((s, i) => (
              <Button
                key={s}
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSubject(s);
                  setType(["项目研究", "合约研究", "钱包研究"][i] ?? "项目研究");
                }}
              >
                {s} <ArrowUpRight size={12} />
              </Button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 mt-5 flex-wrap">
            <label className="flex gap-3 items-center text-xs text-muted-foreground">
              研究类型
              <select aria-label="研究类型" value={type} onChange={(e) => setType(e.target.value)}>
                {["项目研究", "合约研究", "钱包研究", "Token 研究", "自定义研究"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <span className="text-[10px] text-muted-foreground">
              当前数据集：Nova Protocol · 虚构项目
            </span>
          </div>
          <div className="flex gap-4 mt-5 max-md:flex-col">
            {[
              {
                value: "normal" as const,
                icon: FileCheck2,
                title: "普通模式",
                desc: "快速了解项目，获得简明易懂的研究结果。",
              },
              {
                value: "pro" as const,
                icon: Layers3,
                title: "专业模式",
                desc: "深入多维度数据、研究证据与关联关系。",
              },
            ].map((m) => (
              <Button
                variant="outline"
                className={`mode-button h-auto whitespace-normal ${mode === m.value ? "selected" : ""}`}
                key={m.value}
                onClick={() => setMode(m.value)}
                aria-pressed={mode === m.value}
              >
                <m.icon className="text-primary mt-0.5" />
                <div className="flex-1">
                  <h3>
                    {m.title}
                    {m.value === "normal" && (
                      <span className="text-[9px] text-muted-foreground ml-2">默认</span>
                    )}
                  </h3>
                  <p>{m.desc}</p>
                </div>
                <span
                  className={`size-4 shrink-0 border rounded-full grid place-items-center ${mode === m.value ? "border-primary text-primary" : "border-border"}`}
                >
                  {mode === m.value && <span className="size-2 rounded-full bg-primary" />}
                </span>
              </Button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 flex-wrap mt-6">
            <p className="text-[10px] text-muted-foreground">
              自定义输入将使用 Nova Protocol 示例数据，不生成真实项目结论。
            </p>
            <Button
              onClick={() => {
                if (!subject.trim()) {
                  setError("请输入研究对象或选择一个示例。");
                  return;
                }
                setProgress(0);
              }}
              disabled={progress >= 0}
            >
              <Sparkles />
              开始研究 <ArrowRight />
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
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">{proOnly ? "专业研究记录" : "最近研究"}</h2>
          <span className="text-[11px] text-muted-foreground">{rows.length} 份示例研究报告</span>
        </div>
        <div className="filters">
          <div className="search-field">
            <Search />
            <input
              aria-label="搜索研究"
              placeholder="搜索研究对象"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            aria-label="筛选研究类型"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["全部类型", "项目研究", "合约研究", "钱包研究", "Token 研究", "自定义研究"].map(
              (t) => (
                <option key={t}>{t}</option>
              ),
            )}
          </select>
          <select aria-label="研究排序" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>最新优先</option>
            <option>最早优先</option>
          </select>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {["研究对象", "研究类型", "研究模式", "创建时间", "状态", ""].map((t, i) => (
                  <th key={i}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>
                    <span className="font-semibold">{r.subject}</span>
                    <p className="text-[9px] text-muted-foreground mt-1">Fictional Demo Project</p>
                  </td>
                  <td>{r.type}</td>
                  <td>
                    <span className={r.mode === "pro" ? "tag" : ""}>
                      {r.mode === "pro" ? "专业模式" : "普通模式"}
                    </span>
                  </td>
                  <td className="text-muted-foreground font-mono text-[10px]">{r.created}</td>
                  <td>
                    <Status value={r.status} />
                  </td>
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
          {!rows.length && <div className="empty-state">没有找到对应的研究记录。</div>}
        </div>
      </div>
      <Dialog
        open={progress >= 0}
        onOpenChange={(open) => {
          if (!open) setProgress(-1);
        }}
      >
        <DialogContent>
          <DialogTitle>正在完成你的研究</DialogTitle>
          <DialogDescription>模拟研究过程 · 使用虚构 Nova Protocol 示例数据</DialogDescription>
          <div className="space-y-5 py-4">
            {stages.map((s, i) => (
              <div
                className={`flex items-center gap-3 text-sm ${i > progress ? "text-muted-foreground" : i === progress ? "text-primary" : "text-success"}`}
                key={s}
              >
                {i < progress ? (
                  <Check size={18} />
                ) : i === progress ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <span className="size-4 rounded-full border border-border" />
                )}
                {s}
              </div>
            ))}
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <progress className="w-full h-1.5 accent-primary" max={5} value={progress + 1} />
          </div>
          <Button variant="outline" onClick={() => setProgress(-1)}>
            取消研究
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function Report({ id, pro = false }: { id: string; pro?: boolean }) {
  const { state } = useDemo();
  const record = state.research.find((r) => r.id === id);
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
        未找到这份研究报告。
        <Button asChild variant="link">
          <Link to="/app">返回研究工作台</Link>
        </Button>
      </div>
    );
  return (
    <div className="fade-in">
      <div className="flex items-center justify-between gap-3 mb-5">
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/history">← 我的研究</Link>
        </Button>
        <DemoLabel>Fictional Demo Project — Not Real On-chain Data</DemoLabel>
      </div>
      <div className="flex justify-between gap-4 items-start flex-wrap">
        <div className="flex items-center gap-4">
          <div className="size-14 bg-brand text-brand-foreground grid place-items-center font-bold text-3xl rounded-lg">
            N
          </div>
          <div>
            <h1 className="page-title">{record?.subject ?? "Nova Protocol"}</h1>
            <p className="text-xs text-muted-foreground mt-2">
              {pro ? "专业研究报告" : "项目研究报告"} · DeFi / Ethereum · Demo
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Status value="completed" />
          {pro && (
            <Button asChild variant="outline" size="sm">
              <Link to="/app/report/$id" params={{ id }}>
                普通报告
              </Link>
            </Button>
          )}
        </div>
      </div>
      <div className="flex gap-5 flex-wrap text-[10px] text-muted-foreground mt-5">
        <span>研究时间：{record?.created ?? "2026-12-04 10:36"}</span>
        <span>数据更新：2026-12-04 10:36 UTC+8</span>
        <span>数据覆盖：{pro ? "6 个维度 · 部分信息未核验" : "5 项示例证据"}</span>
      </div>
      {pro ? (
        <ProReport />
      ) : (
        <div className="report-layout">
          <div>
            <div className="panel">
              <h2 className="panel-title">这个项目是什么？</h2>
              <p className="text-sm leading-8 text-muted-foreground">
                Nova Protocol
                是一个虚构的去中心化金融协议，展示如何通过智能合约提供资产借贷与流动性服务。它属于
                Web3 / DeFi 领域，用户通常关注其合约权限、代币分配与项目透明度。
              </p>
              {record && record.subject !== "Nova Protocol" && (
                <p className="text-xs text-warning mt-4">
                  你输入的研究对象为「{record.subject}」；当前报告仅套用 Nova Protocol
                  虚构示例，不代表该对象的真实判断。
                </p>
              )}
              <div className="conclusion">
                <div className="flex gap-2 items-center text-primary text-xs font-semibold">
                  <Sparkles size={15} />
                  一句话调查结论
                </div>
                <p className="text-sm mt-3">
                  该示例项目提供去中心化金融服务，具有一定的公开活动记录，但部分关键权限、持仓关联和运营信息仍需进一步核实。
                </p>
              </div>
              <h2 className="panel-title mt-8">三个最重要的关注事项</h2>
              {[evidence[1], evidence[2], evidence[4]].map(
                (e, i) =>
                  e && (
                    <div className="evidence-row items-start" key={e.id}>
                      <span className="text-xs text-muted-foreground font-mono mt-1">0{i + 1}</span>
                      <div className="flex-1">
                        <h3>{e.title}</h3>
                        <p className="leading-7 mt-2 text-xs">{e.description}</p>
                        <div className="flex items-center gap-3 mt-3">
                          <Status value={e.status} />
                          <EvidenceButton item={e} />
                        </div>
                      </div>
                    </div>
                  ),
              )}
            </div>
            <div className="panel mt-6">
              <h2 className="panel-title">证据状态与原始依据</h2>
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
                进入专业研究 <ArrowRight />
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/app/experts">
                  找专家帮我解读 <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <aside className="report-aside">
            <ExpertCTA />
            <div className="mt-6 panel">
              <h3 className="text-sm mb-4">如何理解研究状态？</h3>
              <p className="text-xs leading-7 text-muted-foreground">
                已核实：演示证据一致。
                <br />
                需要关注：需进一步核验。
                <br />
                尚未确认：证据不足。
                <br />
                <br />
                缺少数据并不等同于风险，我们不提供综合安全分数。
              </p>
            </div>
          </aside>
        </div>
      )}
      <Dialog open={deeper} onOpenChange={setDeeper}>
        <DialogContent>
          <DialogTitle>开启专业研究</DialogTitle>
          <DialogDescription>模拟更深层的研究工作流，而不是扩写普通报告。</DialogDescription>
          <div className="flex gap-3 items-center text-primary py-8">
            <Loader2 className="animate-spin" />
            {["查询六大维度数据", "交叉核验来源与关联关系", "整理未解决问题与专业报告"][stage]}
          </div>
        </DialogContent>
      </Dialog>
      <Disclaimer />
    </div>
  );
}
const sections = [
  "项目基本面",
  "合约分析",
  "钱包分析",
  "资金流向",
  "Tokenomics",
  "开发活动",
  "项目公开信息",
  "交叉验证",
  "未解决问题",
];
const explanations: Record<string, { what: string; why: string; source: string; limit: string }> = {
  TVL: {
    what: "总锁定价值，通常指协议内存入资产的总价值。",
    why: "帮助理解协议的资金规模，但不是收入或安全性的证明。",
    source: "通常来自合约余额与资产价格，本演示没有可核验来源。",
    limit: "资产价格与重复统计会影响结果。当前显示暂无可验证数据。",
  },
  代理合约: {
    what: "一种将入口地址与业务逻辑分离的合约结构。",
    why: "可更新逻辑，但也需要理解升级权限由谁控制。",
    source: "本演示的模拟合约源码与权限解析。",
    limit: "代理结构本身不是风险结论。管理员身份与多签规则仍未核实。",
  },
  持仓集中度: {
    what: "少数地址所持代币占总供应的比例。",
    why: "帮助理解分配结构和可能的治理集中情况。",
    source: "模拟持仓快照，前十地址合计 42%。",
    limit: "地址不等于真实身份。交易所或合约地址可能代表很多用户。",
  },
  解锁安排: {
    what: "代币按既定时间逐步进入可转移状态的安排。",
    why: "有助于理解未来供应结构变化。",
    source: "虚构 Demo Tokenomics 文档。",
    limit: "文档计划与真实执行可能不同，不预测价格或投资回报。",
  },
  开发活跃度: {
    what: "提交记录、版本发布等公开开发活动。",
    why: "用于了解项目代码维护情况。",
    source: "模拟开发仓库快照与 Release 记录。",
    limit: "提交次数不是代码质量或项目成功的保证。",
  },
};
function Explain({ term }: { term: string }) {
  const [open, setOpen] = useState(false);
  const info = explanations[term];
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-6"
        aria-label={`解释${term}`}
        title={`解释 ${term}`}
        onClick={() => setOpen(true)}
      >
        <CircleHelp size={13} />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>{term} · 解释一下</DialogTitle>
          <DialogDescription>用更通俗的语言理解专业指标</DialogDescription>
          {info && (
            <div className="space-y-4 text-sm leading-7">
              {[
                ["这个指标是什么", info.what],
                ["为什么重要", info.why],
                ["数据从哪里来", info.source],
                ["有什么局限", info.limit],
              ].map(([k, v]) => (
                <div key={k}>
                  <h3 className="text-xs text-primary mb-1">{k}</h3>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
function ProReport() {
  return (
    <div className="pro-layout">
      <nav className="pro-toc">
        {sections.map((s, i) => (
          <a href={`#report-section-${i}`} key={s}>
            {String(i + 1).padStart(2, "0")}　{s}
          </a>
        ))}
      </nav>
      <div>
        <section className="panel report-section" id="report-section-0">
          <h2>01 项目基本面</h2>
          <p className="text-xs leading-7 text-muted-foreground mb-5">
            Nova Protocol · 虚构 DeFi 借贷协议 · Ethereum。公开信息完整性与运营数据覆盖有限。
          </p>
          <div className="grid grid-cols-3 max-md:grid-cols-2 gap-4">
            {["TVL", "交易量", "协议费用", "公开收入", "协议类型", "所属链"].map((s, i) => (
              <div className="border-t border-border pt-4" key={s}>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  {s}
                  {s === "TVL" && <Explain term={s} />}
                </div>
                <p className="text-sm mt-3">
                  {i < 4 ? "暂无可验证数据" : i === 4 ? "借贷 / Demo" : "Ethereum / Demo"}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="panel report-section" id="report-section-1">
          <h2>
            02 合约分析 <Explain term="代理合约" />
          </h2>
          <dl className="grid grid-cols-[110px_1fr] gap-y-4 text-xs">
            <dt className="text-muted-foreground">合约标识</dt>
            <dd className="font-mono break-all">DEMO_CONTRACT_NOVA_001（非真实地址）</dd>
            <dt className="text-muted-foreground">所属网络</dt>
            <dd>Ethereum（Demo）</dd>
            <dt className="text-muted-foreground">源码公开</dt>
            <dd>
              <Status value="verified" />
            </dd>
            <dt className="text-muted-foreground">代理合约</dt>
            <dd>是 · 模拟 UUPS 代理</dd>
            <dt className="text-muted-foreground">管理员权限</dt>
            <dd>升级逻辑、调整参数 · 多签控制尚未核实</dd>
            <dt className="text-muted-foreground">关键函数</dt>
            <dd className="font-mono">upgradeTo / setParameters / pause</dd>
          </dl>
          <div className="mt-5">
            <EvidenceList limit={2} />
          </div>
        </section>
        <section className="panel report-section" id="report-section-2">
          <h2>
            03 钱包分析 <Explain term="持仓集中度" />
          </h2>
          <p className="text-xs text-muted-foreground mb-5">
            前十大演示地址持仓合计 42%。关联关系为推断，不能识别真实身份。
          </p>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>示例地址</th>
                  <th>持仓比例</th>
                  <th>标签</th>
                  <th>关联可信程度</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["DEMO_WALLET_A", "18%", "项目金库（示例）", "未独立核验"],
                  ["DEMO_WALLET_B", "12%", "流动性合约（示例）", "演示证据一致"],
                  ["DEMO_WALLET_C", "7%", "未知", "尚未确认"],
                  ["DEMO_WALLET_D", "5%", "未知", "尚未确认"],
                ].map((r) => (
                  <tr key={r[0]}>
                    {r.map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4">{evidence[2] && <EvidenceButton item={evidence[2]} />}</div>
        </section>
        <section className="panel report-section" id="report-section-3">
          <h2>04 资金流向</h2>
          <p className="text-xs text-muted-foreground">模拟交易路径，不表示真实资金或主体关联。</p>
          <div className="flow-diagram">
            {["资金来源 A", "中转地址 B", "协议金库 C"].map((s, i) => (
              <div key={s} className="contents">
                {i > 0 && <ArrowRight size={16} className="text-primary shrink-0" />}
                <div className="flow-node">
                  <Wallet size={19} className="text-primary mx-auto mb-3" />
                  <h3>{s}</h3>
                  <p>DEMO_NODE_{i + 1}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] font-mono text-muted-foreground">
            交易标识：DEMO_TX_001 · 2026-12-04 10:00 UTC+8 · 关联关系尚未确认
          </p>
        </section>
        <section className="panel report-section" id="report-section-4">
          <h2>
            05 Tokenomics <Explain term="解锁安排" />
          </h2>
          <div className="grid grid-cols-2 gap-5 two-col">
            <div>
              <p className="text-xs text-muted-foreground mb-3">
                示例总供应：100,000,000 NOVA
                <br />
                示例流通：35,000,000 NOVA
              </p>
              {[
                ["生态激励", 40],
                ["团队", 20],
                ["社区", 25],
                ["金库", 15],
              ].map(([label, p]) => (
                <div key={label} className="mt-4">
                  <div className="flex justify-between text-xs mb-2">
                    <span>{label}</span>
                    <span>{p}%</span>
                  </div>
                  <progress className="h-2 w-full accent-primary" value={Number(p)} max={100} />
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm mb-4">解锁与流动性</h3>
              <p className="text-xs text-muted-foreground leading-8">
                团队：示例锁定 12 个月后线性解锁。
                <br />
                社区：按演示治理方案逐步分配。
                <br />
                流动性深度：暂无可验证数据。
                <br />
                主要持仓关联：尚未确认。
              </p>
              <div className="mt-4">{evidence[3] && <EvidenceButton item={evidence[3]} />}</div>
            </div>
          </div>
        </section>
        <section className="panel report-section" id="report-section-5">
          <h2>
            06 开发活动 <Explain term="开发活跃度" />
          </h2>
          <p className="text-xs text-muted-foreground">
            仓库：Demo / nova-protocol · 非真实 GitHub 项目
          </p>
          <LineChart short />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>模拟提交：24 次 / 30 天</span>
            <span>示例 Release：v1.2</span>
            <span>最近活动：12 月 03 日</span>
          </div>
          <p className="text-xs leading-7 text-muted-foreground mt-5">
            主要代码变化：参数校验、测试补充与权限文档更新。开发数量不等于代码质量。
          </p>
        </section>
        <section className="panel report-section" id="report-section-6">
          <h2>07 项目公开信息</h2>
          <p className="text-sm leading-8 text-muted-foreground">
            示例公开文档包含协议定位、代币分配与权限说明。项目实际团队、独立审计、运营收入及治理控制主体均暂无可验证数据。
          </p>
        </section>
        <section className="panel report-section" id="report-section-7">
          <h2>08 多来源交叉验证</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>研究事项</th>
                  <th>来源 A · 文档</th>
                  <th>来源 B · 模拟源码</th>
                  <th>核验结果</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>源码公开</td>
                  <td>提供源码</td>
                  <td>示例字节码匹配</td>
                  <td>
                    <Status value="verified" />
                  </td>
                </tr>
                <tr>
                  <td>管理员控制</td>
                  <td>描述为多签</td>
                  <td>权限主体待核验</td>
                  <td>
                    <Status value="needs_attention" />
                  </td>
                </tr>
                <tr>
                  <td>运营收入</td>
                  <td>缺少独立依据</td>
                  <td>暂无对应证据</td>
                  <td>
                    <Status value="unconfirmed" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel report-section" id="report-section-8">
          <h2>09 未解决问题与研究局限</h2>
          <ul className="text-xs text-muted-foreground leading-8 list-disc pl-4">
            <li>管理员多签规则及实际控制主体未独立核验。</li>
            <li>部分持仓地址的关联关系与标签尚未确认。</li>
            <li>公开收入、协议费用与流动性缺少可靠来源。</li>
            <li>所有数据均为演示，无法据此评价真实项目。</li>
          </ul>
        </section>
        <div className="flex gap-3 flex-wrap">
          <Button asChild>
            <Link to="/app/experts">
              找专家帮我解读 <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/app/experts">
              申请专业复核 <ShieldCheck />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
