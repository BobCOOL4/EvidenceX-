import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Check,
  Cpu,
  FileCheck2,
  Fingerprint,
  GitBranch,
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
import { useDemo } from "@/lib/demo/store";
import { commissionSplit, evidence } from "@/lib/demo/model";
import { DemoLabel, EvidenceList, PageHeading, Preview } from "./common";
import { ExpertCard } from "./experts";
const values = [
  {
    icon: Sparkles,
    title: "AI Research",
    zh: "从复杂信息中，找到关键证据。",
    text: "自动收集公开信息、拆解研究问题、交叉核验来源，形成清晰、可追溯的研究报告。",
  },
  {
    icon: Network,
    title: "Human Expertise",
    zh: "让专业经验，补全 AI 的边界。",
    text: "连接专业领域顾问，按需提供报告解读、独立复核与定制研究服务。",
  },
  {
    icon: FileCheck2,
    title: "Evidence-based Decision",
    zh: "不止一个结论，更有判断依据。",
    text: "每项重要发现都关联原始证据、来源和核验状态，清晰区分事实、推断与未确认信息。",
  },
];
export function HomePage() {
  const { state } = useDemo();
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container-page">
          <div className="hero-heading fade-in">
            <div className="eyebrow justify-center">
              <span className="size-1.5 rounded-full bg-primary" /> AI RESEARCH × HUMAN EXPERTISE
            </div>
            <h1>
              让每个人都能获得
              <br />
              <span>专业研究能力。</span>
            </h1>
            <p className="hero-copy">
              EvidenceX 将 AI 深度研究与专业人士的经验连接起来，
              <br className="hide-mobile" />
              让复杂的信息调查、专业分析与人工复核，变得简单、透明、高效。
            </p>
            <div className="flex justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/app">
                  <Sparkles />
                  开始 AI 研究 <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/business">
                  了解平台模式 <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-kicker">
              <span className="flex gap-1.5 items-center">
                <Check size={12} />
                基于证据的研究
              </span>
              <span className="flex gap-1.5 items-center">
                <Check size={12} />
                按需连接真人专家
              </span>
              <span className="flex gap-1.5 items-center">
                <Check size={12} />
                Web3 首期领域
              </span>
            </div>
          </div>
          <Preview />
        </div>
      </section>
      <section className="section container-page">
        <div className="section-top">
          <div>
            <div className="eyebrow">RESEARCH, REIMAGINED</div>
            <h2>从信息调查，到专业判断。</h2>
          </div>
          <p className="text-xs text-muted-foreground leading-7">
            AI 的研究效率，人的专业经验。
            <br />
            在同一个平台，形成完整的决策依据。
          </p>
        </div>
        <div className="value-grid">
          {values.map((v, i) => (
            <div className="value-item" key={v.title}>
              <span className="number">0{i + 1}</span>
              <div className="value-icon">
                <v.icon size={21} />
              </div>
              <h3>{v.title}</h3>
              <p className="font-medium text-foreground mb-2">{v.zh}</p>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section bg-muted border-y border-border">
        <div className="container-page">
          <div className="section-top">
            <div>
              <div className="eyebrow">ONE CONNECTED WORKFLOW</div>
              <h2>一次研究，一条完整的证据链。</h2>
              <p className="section-description">从一个问题出发，按需深入，让每一步都有据可查。</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/product">
                探索产品能力 <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="workflow bg-background">
            {[
              {
                icon: Search,
                title: "提交研究需求",
                text: "项目、代币、合约或钱包地址",
                tag: "Nova Protocol",
              },
              {
                icon: Cpu,
                title: "AI 调查与证据整理",
                text: "公开资料 · 交叉验证 · 研究报告",
                tag: "5 项证据已整理",
              },
              {
                icon: Layers3,
                title: "按需深入专业研究",
                text: "合约、持仓、资金与开发活动",
                tag: "6 大研究维度",
              },
              {
                icon: Network,
                title: "专家解读与独立复核",
                text: "专业补充 · 最终交付 · 用户评价",
                tag: "AI + 人类专业判断",
              },
            ].map((v, i) => (
              <div className="workflow-item" key={v.title}>
                <div className="flex justify-between text-primary">
                  <v.icon size={22} />
                  <span className="text-[10px] font-mono text-muted-foreground">0{i + 1}</span>
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <span className="tag mt-5">{v.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container-page">
        <div className="section-top">
          <div>
            <div className="eyebrow">GO DEEPER, WHEN YOU NEED TO</div>
            <h2>先看懂，再看深。</h2>
          </div>
          <p className="text-xs text-muted-foreground">普通模式满足日常研究，专业模式按需展开。</p>
        </div>
        <div className="grid grid-cols-2 gap-8 two-col">
          <div className="border-t border-border pt-6">
            <div className="flex justify-between">
              <h3 className="text-lg">普通研究</h3>
              <span className="tag">默认模式</span>
            </div>
            <p className="section-description">用通俗的语言，快速理解一个项目。</p>
            <ul className="space-y-3 mt-5 text-xs text-muted-foreground">
              {["一句话调查结论", "三个最重要的关注事项", "清晰标注的证据状态"].map((t) => (
                <li className="flex gap-2 items-center" key={t}>
                  <Check size={13} className="text-success" />
                  {t}
                </li>
              ))}
            </ul>
            <Button asChild variant="link" className="px-0 mt-5">
              <Link to="/app/report/$id" params={{ id: "nova" }}>
                查看普通报告 <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="border-t border-primary pt-6">
            <div className="flex justify-between">
              <h3 className="text-lg">专业研究</h3>
              <span className="tag">深入分析</span>
            </div>
            <p className="section-description">触发更深层的研究流程，而非简单文字扩写。</p>
            <ul className="space-y-3 mt-5 text-xs text-muted-foreground">
              {["六大研究维度与关联分析", "多来源证据交叉验证", "未解决问题与研究局限"].map((t) => (
                <li className="flex gap-2 items-center" key={t}>
                  <Check size={13} className="text-primary" />
                  {t}
                </li>
              ))}
            </ul>
            <Button asChild variant="link" className="px-0 mt-5">
              <Link to="/app/report/$id/pro" params={{ id: "nova" }}>
                查看专业报告 <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section bg-muted border-y border-border">
        <div className="container-page">
          <div className="section-top">
            <div>
              <div className="eyebrow">MEET YOUR RESEARCH PARTNER</div>
              <h2>AI 负责效率，专家负责专业判断。</h2>
              <p className="section-description">
                选择适合你的专业顾问，让复杂研究多一份独立解读。
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/experts">
                查看全部专家 <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="expert-grid">
            {state.experts.slice(0, 3).map((e) => (
              <ExpertCard expert={e} key={e.id} />
            ))}
          </div>
        </div>
      </section>
      <section className="section container-page">
        <div className="section-top">
          <div>
            <div className="eyebrow">BUILT FOR A CONNECTED FUTURE</div>
            <h2>一个平台，连接研究与专业服务。</h2>
            <p className="section-description">
              以 Web3 为起点，构建可复用的研究工作流与专家协作体系。
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/business">
              查看商业模式 <ArrowRight />
            </Link>
          </Button>
        </div>
        <RevenueGrid />
        <Expansion />
      </section>
      <section className="bg-accent border-t border-border py-12">
        <div className="container-page flex justify-between items-center flex-wrap gap-6">
          <div>
            <h2 className="text-2xl font-semibold">你的下一个问题，值得专业研究。</h2>
            <p className="text-xs text-muted-foreground mt-3">
              Professional Research, Within Everyone’s Reach.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/app">
              开始一次研究 <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
function RevenueGrid() {
  return (
    <div className="grid grid-cols-4 gap-5 max-md:grid-cols-2">
      {[
        { icon: Zap, title: "AI 研究订阅", en: "AI Research Subscription" },
        { icon: Network, title: "专家服务佣金", en: "Expert Service Commission" },
        { icon: Globe2, title: "企业解决方案", en: "Enterprise Solutions" },
        { icon: Layers3, title: "API 与数据服务", en: "API & Data Services" },
      ].map((v) => (
        <div key={v.title} className="value-item">
          <v.icon size={22} className="text-primary mb-5" />
          <h3 className="text-sm">{v.title}</h3>
          <p className="text-[10px]">{v.en}</p>
        </div>
      ))}
    </div>
  );
}
function Expansion() {
  return (
    <div className="mt-14 border-t border-border pt-7">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm">从 Web3 出发，走向更多专业领域。</h3>
        <span className="text-[10px] text-muted-foreground">行业扩展规划</span>
      </div>
      <div className="grid grid-cols-4 gap-5 max-md:grid-cols-2">
        {["Web3 / 区块链研究", "AI 技术与产品研究", "跨境贸易与企业情报", "工程、制造与供应链"].map(
          (s, i) => (
            <div key={s}>
              <p className="text-[10px] text-muted-foreground font-mono mb-3">
                PHASE 0{i + 1} {i === 0 ? "· 首期领域" : ""}
              </p>
              <p
                className={`text-xs ${i === 0 ? "text-primary font-semibold" : "text-muted-foreground"}`}
              >
                {s}
              </p>
            </div>
          ),
        )}
      </div>
      <p className="text-[10px] text-muted-foreground mt-6">
        平台能力可以复用；每个新行业仍需独立的数据源、研究规则与专家认证体系。
      </p>
    </div>
  );
}
export function ProductPage() {
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow="THE EVIDENCEX PLATFORM"
        title="让研究有结构，让结论有依据。"
        description="统一的研究引擎、可追溯的证据层与人类专业知识，共同完成一次完整研究。"
        action={
          <Button asChild>
            <Link to="/app">
              体验研究工作台 <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="section">
        <h2>AI Research Engine</h2>
        <p className="section-description">专业任务模块协同工作，不是独立且完全自主的 AI 系统。</p>
        <div className="grid grid-cols-4 max-md:grid-cols-2 gap-5 mt-7">
          {[
            "Project",
            "Contract",
            "Wallet",
            "Flow",
            "Token",
            "Development",
            "Evidence",
            "Report",
          ].map((s, i) => (
            <div className="panel" key={s}>
              <Cpu size={22} className="text-primary mb-5" />
              <h3 className="text-sm">{s} Agent</h3>
              <p className="text-xs text-muted-foreground mt-3">
                {
                  [
                    "项目基本面",
                    "智能合约权限",
                    "钱包与持仓",
                    "资金流向",
                    "代币经济模型",
                    "开发活动",
                    "证据交叉验证",
                    "报告组织生成",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-10 two-col">
        <div>
          <div className="eyebrow">THE EVIDENCE LAYER</div>
          <h2>统一证据层</h2>
          <p className="section-description">
            每条发现关联来源、时间、原始材料、事实属性与核验结果。
          </p>
          <div className="mt-6">
            <EvidenceList />
          </div>
        </div>
        <div>
          <div className="eyebrow">PROFESSIONAL RESEARCH</div>
          <h2>六大专业研究维度</h2>
          <div className="grid grid-cols-2 gap-4 mt-6">
            {["合约权限", "钱包持仓", "资金流向", "代币分配", "项目基本面", "开发活动"].map((t) => (
              <div className="panel" key={t}>
                <ShieldCheck size={18} className="text-primary mb-3" />
                <h3 className="text-sm">{t}</h3>
                <p className="text-[11px] leading-6 text-muted-foreground mt-2">
                  多来源分析与证据核验，清楚呈现数据覆盖与研究局限。
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="section border-t border-border mt-12">
        <h2>Human Expert Marketplace</h2>
        <p className="section-description">
          不是普通客服，而是有专业领域、服务标准、订单记录与独立交付的专业服务网络。
        </p>
        <div className="flex gap-3 mt-7">
          <Button asChild>
            <Link to="/experts">
              寻找专业顾问 <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/expert/dashboard">体验专家工作台</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
export function ResearchPage() {
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow="RESEARCH IN PRACTICE"
        title="一份结论背后，应该有一条证据链。"
        description="通过虚构的 Nova Protocol，体验从简明调查到专业复核的完整研究流程。"
        action={<DemoLabel />}
      />
      <div className="grid grid-cols-2 gap-7 mt-10 two-col">
        {["普通研究报告", "专业研究报告"].map((t, i) => (
          <div className="panel" key={t}>
            <div className="flex justify-between">
              <span className="tag">{i ? "专业模式" : "普通模式"}</span>
              <DemoLabel />
            </div>
            <h2 className="text-2xl mt-7 mb-3">Nova Protocol</h2>
            <p className="text-xs text-muted-foreground">
              DeFi · Ethereum · Fictional Demo Project
            </p>
            <p className="text-sm leading-8 mt-6 mb-7">
              {i
                ? "深入合约权限、钱包持仓、资金流向、Tokenomics、项目基本面与开发活动，交叉核验证据并明确未解决的问题。"
                : "用通俗的语言理解项目，关注三个最重要的事项，清晰区分已核实与尚未确认的信息。"}
            </p>
            <Button asChild variant={i ? "default" : "outline"}>
              {i ? (
                <Link to="/app/report/$id/pro" params={{ id: "nova" }}>
                  阅读专业报告 <ArrowRight />
                </Link>
              ) : (
                <Link to="/app/report/$id" params={{ id: "nova" }}>
                  阅读普通报告 <ArrowRight />
                </Link>
              )}
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <h2 className="text-xl mb-4">研究证据预览</h2>
        <EvidenceList />
      </div>
      <p className="text-xs text-muted-foreground leading-7 mt-8">
        Nova Protocol 为虚构项目。此处的报告不代表对任何真实项目的评价，不构成投资建议。
      </p>
    </div>
  );
}
export function BusinessPage() {
  const [amount, setAmount] = useState(100);
  const [percent, setPercent] = useState(20);
  const split = commissionSplit(amount, percent);
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow="THE BUSINESS OF BETTER RESEARCH"
        title="连接研究需求，形成专业服务闭环。"
        description="以 AI 研究为入口，以专家服务满足深度需求，通过服务质量与用户信任持续创造价值。"
      />
      <div className="mt-12 workflow">
        {["用户提出研究需求", "AI 完成基础研究", "专家提供专业服务", "交付、评价与平台收入"].map(
          (s, i) => (
            <div className="workflow-item" key={s}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{s}</h3>
              <p>
                {
                  [
                    "普通研究与专业研究按需选择",
                    "证据整理、报告生成与需求识别",
                    "报告解读、独立复核、定制研究",
                    "订单管理与质量控制形成服务闭环",
                  ][i]
                }
              </p>
            </div>
          ),
        )}
      </div>
      <div className="section">
        <h2 className="mb-7">四个可持续收入方向</h2>
        <RevenueGrid />
      </div>
      <div className="grid grid-cols-2 gap-10 two-col border-y border-border py-10">
        <div>
          <div className="eyebrow">SERVICE ECONOMICS</div>
          <h2 className="text-2xl mt-4">透明的专业服务分配。</h2>
          <p className="section-description">调整订单金额与佣金比例，查看专家与平台的示例分配。</p>
          <p className="text-xs text-muted-foreground leading-7 mt-7">
            以上仅为产品演示参数，不代表平台最终收费政策。正式上线前需完成金融咨询、支付及消费者保护等法律合规审查。
          </p>
        </div>
        <div className="panel">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">佣金计算器</h3>
            <DemoLabel>演示参数</DemoLabel>
          </div>
          <label className="text-xs block mt-6">
            专家订单金额（元）
            <input
              className="block w-full mt-2"
              type="number"
              min="0"
              max="1000000"
              aria-label="专家订单金额"
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
            />
          </label>
          <label className="text-xs block mt-5">
            平台佣金比例 <span className="float-right text-primary font-semibold">{percent}%</span>
            <input
              className="block w-full mt-4"
              type="range"
              min="0"
              max="100"
              aria-label="平台佣金比例"
              value={percent}
              onChange={(e) => setPercent(Number(e.target.value))}
            />
          </label>
          <div className="grid grid-cols-2 gap-5 border-t border-border mt-6 pt-5">
            <div>
              <p className="text-xs text-muted-foreground">专家获得</p>
              <p className="text-3xl mt-2 font-semibold text-success" data-testid="expert-share">
                ¥{split.expert.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">平台获得</p>
              <p className="text-3xl mt-2 font-semibold text-primary" data-testid="platform-share">
                ¥{split.platform.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Expansion />
      <div className="section">
        <h2>长期优势来自持续积累。</h2>
        <div className="grid grid-cols-5 gap-4 max-md:grid-cols-2 mt-7">
          {["AI 研究工作流", "统一证据体系", "专家服务网络", "AI 与人工协作", "跨行业能力扩展"].map(
            (s, i) => (
              <div className="value-item" key={s}>
                <span className="text-primary text-xs">0{i + 1}</span>
                <h3 className="text-sm mt-4">{s}</h3>
              </div>
            ),
          )}
        </div>
        <p className="section-description mt-8">
          数据质量、研究工作流、专家服务质量与用户信任，才是平台的长期能力，而非简单接入一个大模型。
        </p>
      </div>
    </div>
  );
}
export function AboutPage() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="container-page section fade-in">
      <PageHeading
        eyebrow="ABOUT EVIDENCEX"
        title="专业研究，不应只属于少数人。"
        description="Professional Research, Within Everyone’s Reach."
      />
      <div className="grid grid-cols-2 gap-12 mt-12 two-col">
        <div>
          <h2 className="text-xl mb-5">我们的使命</h2>
          <p className="text-base leading-9 text-muted-foreground">
            让专业研究能力不再只属于少数专家。我们希望每个人都能理解复杂信息背后的事实，找到合适的专业知识，形成有依据的判断。
          </p>
        </div>
        <div>
          <h2 className="text-xl mb-5">我们的愿景</h2>
          <p className="text-base leading-9 text-muted-foreground">
            建立一个连接 AI
            研究能力与人类专业知识的开放服务平台。以证据透明、研究边界与专业协作为核心，而不是给出缺乏依据的答案。
          </p>
        </div>
      </div>
      <div className="section">
        <div className="value-grid">
          {values.map((v) => (
            <div className="value-item" key={v.title}>
              <div className="value-icon">
                <v.icon size={22} />
              </div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
        <Expansion />
      </div>
      <div className="border-t border-border py-8 flex justify-between items-center flex-wrap gap-6">
        <div>
          <h2 className="text-xl">一起拓展专业研究的边界。</h2>
          <p className="section-description">专家入驻、行业研究与企业合作。</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          联系合作 <ArrowRight />
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>合作意向</DialogTitle>
          <DialogDescription>仅为本地 Demo 表单，不会发送真实消息。</DialogDescription>
          {sent ? (
            <div className="text-success py-5">已记录模拟合作意向，感谢你的关注。</div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input className="w-full" required aria-label="姓名" placeholder="姓名 / 企业名称" />
              <input
                className="w-full"
                required
                type="email"
                aria-label="联系邮箱"
                placeholder="联系邮箱"
              />
              <textarea
                className="w-full"
                required
                aria-label="合作内容"
                placeholder="希望合作的领域"
              />
              <Button type="submit" className="w-full">
                提交模拟意向
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function LegalPage({ terms = false }: { terms?: boolean }) {
  return (
    <div className="container-page section">
      <PageHeading
        title={terms ? "Demo 服务条款" : "Demo 隐私说明"}
        description="EvidenceX 前端产品演示 · 非正式上线法律文件"
      />
      <div className="max-w-3xl text-sm text-muted-foreground leading-8 mt-8 space-y-5">
        <p>
          本产品仅用于展示 AI
          研究与专家服务协作流程，不提供真实支付、身份认证、实时链上查询或投资建议。
        </p>
        <p>
          演示研究、订单、评价及资料保存在当前浏览器本地，不会发送给真实专家。请勿在演示表单中输入敏感信息。
        </p>
        <p>
          所有虚构专家资料、服务资质、研究结论与金额均为 Demo
          示例。正式上线前应完成适用地区的隐私、专业服务与消费者保护合规审查。
        </p>
        <Button asChild>
          <Link to="/app">返回研究工作台</Link>
        </Button>
      </div>
    </div>
  );
}
